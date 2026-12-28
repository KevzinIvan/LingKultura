import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MISSION_CATEGORIES, missions } from "../data/missions";
import {
  PASSING_SCORE,
  getQuizByMissionId,
  getRandomQuizQuestions,
} from "../data/missionQuizzes";

const STORAGE_KEY = "linglultura_explorer_state_v1";

const DEFAULT_STATE = {
  profile: {
    name: "Explorer",
    school: "",
    location: "Indonesia",
    interest: "culture",
    isCustom: false,
  },
  startedMissions: [],
  completedMissions: {}, // { [missionId]: { completedAt: string, score?: number } }
  quizDrafts: {}, // { [missionId]: { [questionId]: optionIndex } }
  quizResults: {}, // { [missionId]: { answers, correctCount, totalQuestions, score, passed, submittedAt } }
};

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const profile = {
      ...DEFAULT_STATE.profile,
      ...(parsed.profile || {}),
    };
    if (profile.school === "Young Explorers Network") {
      profile.school = "";
    }
    delete profile.avatar;

    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const ExplorerContext = createContext(null);

export function ExplorerProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors on restricted browsers
    }
  }, [state]);

  const updateProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
        isCustom: true,
      },
    }));
  };

  const startMission = (missionId) => {
    setState((prev) => {
      if (prev.startedMissions.includes(missionId)) return prev;
      return {
        ...prev,
        startedMissions: [...prev.startedMissions, missionId],
      };
    });
  };

  const setQuizAnswer = (missionId, questionId, optionIndex) => {
    setState((prev) => {
      const startedMissions = prev.startedMissions.includes(missionId)
        ? prev.startedMissions
        : [...prev.startedMissions, missionId];
      const currentDraft = prev.quizDrafts[missionId] || {};
      return {
        ...prev,
        startedMissions,
        quizDrafts: {
          ...prev.quizDrafts,
          [missionId]: {
            ...currentDraft,
            [questionId]: optionIndex,
          },
        },
      };
    });
  };

  const beginMissionQuizAttempt = useCallback((missionId) => {
    setState((prev) => {
      if (!prev.quizDrafts[missionId] && !prev.quizResults[missionId]) {
        return prev;
      }
      const nextDrafts = { ...prev.quizDrafts };
      const nextResults = { ...prev.quizResults };
      delete nextDrafts[missionId];
      delete nextResults[missionId];
      return {
        ...prev,
        quizDrafts: nextDrafts,
        quizResults: nextResults,
      };
    });
  }, []);

  const resetMissionQuiz = (missionId) => {
    setState((prev) => {
      const nextDrafts = { ...prev.quizDrafts };
      const nextResults = { ...prev.quizResults };
      delete nextDrafts[missionId];
      delete nextResults[missionId];
      return {
        ...prev,
        quizDrafts: nextDrafts,
        quizResults: nextResults,
      };
    });
  };

  const submitMissionQuiz = (missionId, questionIds) => {
    const mission = missions.find((m) => m.id === missionId);
    const quizPool = getQuizByMissionId(missionId);
    const questions = questionIds
      ? quizPool.filter((question) => questionIds.includes(question.id))
      : getRandomQuizQuestions(missionId);
    if (!mission || questions.length === 0) return;

    setState((prev) => {
      const answers = prev.quizDrafts[missionId] || {};
      const allAnswered = questions.every(
        (q) => typeof answers[q.id] === "number",
      );
      if (!allAnswered) return prev;

      const correctCount = questions.reduce(
        (sum, q) => sum + (answers[q.id] === q.answer ? 1 : 0),
        0,
      );
      const totalQuestions = questions.length;
      const score = Math.round((correctCount / totalQuestions) * 100);
      const passed = score >= PASSING_SCORE;
      const today = new Date().toISOString().slice(0, 10);
      const alreadyCompleted = Boolean(prev.completedMissions[missionId]);

      const nextResult = {
        answers: { ...answers },
        questionIds: questions.map((question) => question.id),
        correctCount,
        totalQuestions,
        score,
        passed,
        submittedAt: today,
      };

      const nextCompleted =
        passed && !alreadyCompleted
          ? {
              ...prev.completedMissions,
              [missionId]: {
                completedAt: today,
                score,
              },
            }
          : prev.completedMissions;

      return {
        ...prev,
        startedMissions: prev.startedMissions.includes(missionId)
          ? prev.startedMissions
          : [...prev.startedMissions, missionId],
        quizResults: {
          ...prev.quizResults,
          [missionId]: nextResult,
        },
        completedMissions: nextCompleted,
      };
    });
  };

  const computed = useMemo(() => {
    const validIds = new Set(missions.map((m) => m.id));
    const completedIds = Object.keys(state.completedMissions).filter((id) =>
      validIds.has(id),
    );
    const totalMissions = missions.length;
    const completedCount = completedIds.length;
    const totalPoints = completedIds.reduce((sum, id) => {
      const m = missions.find((item) => item.id === id);
      return sum + (m ? m.points : 0);
    }, 0);
    const completionPercent = totalMissions
      ? Math.round((completedCount / totalMissions) * 100)
      : 0;

    const categoryStats = MISSION_CATEGORIES.reduce((acc, category) => {
      const inCat = missions.filter((m) => m.category === category);
      const doneInCat = inCat.filter((m) =>
        Boolean(state.completedMissions[m.id]),
      );
      acc[category] = {
        total: inCat.length,
        completed: doneInCat.length,
        percent: inCat.length
          ? Math.round((doneInCat.length / inCat.length) * 100)
          : 0,
      };
      return acc;
    }, {});

    return {
      completedIds,
      totalMissions,
      completedCount,
      totalPoints,
      completionPercent,
      categoryStats,
    };
  }, [state.completedMissions]);

  const value = {
    ...state,
    ...computed,
    profileModalOpen,
    setProfileModalOpen,
    updateProfile,
    startMission,
    setQuizAnswer,
    beginMissionQuizAttempt,
    submitMissionQuiz,
    resetMissionQuiz,
  };

  return (
    <ExplorerContext.Provider value={value}>
      {children}
    </ExplorerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useExplorer() {
  const ctx = useContext(ExplorerContext);
  if (!ctx) {
    throw new Error("useExplorer must be used within ExplorerProvider");
  }
  return ctx;
}
