import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2, FiVolumeX } from "react-icons/fi";
import MoroccoTermHighlight from "./MoroccoTermHighlight";

const dialectGroups = [
  { id: "darija", dialects: ["darija"] },
  { id: "central", dialects: ["tamazight"] },
  { id: "north", dialects: ["tarifit"] },
  { id: "south", dialects: ["tachelhit"] },
];

const dialectAudioFiles = {
  darija: {
    greeting: "Darija/Darija.mp3",
    howAreYou: "Darija/Darija1.mp3",
    thanks: "Darija/Darija2.mp3",
    goodbye: "Darija/Darija3.mp3",
  },
  tamazight: {
    greeting: "Azul.wav",
    howAreYou: "MamekTellid.wav",
    thanks: "Tammirt.wav",
    goodbye: "artufat.wav",
  },
  tarifit: {
    greeting: "Azul.wav",
    howAreYou: "MamekTellid.wav",
    thanks: "Tammirt.wav",
    goodbye: "artufat.wav",
  },
  tachelhit: {
    greeting: "Azul.wav",
    howAreYou: "manktgit.wav",
    thanks: "Tammirt.wav",
    goodbye: "artufat.wav",
  },
};

function MoroccoDialects() {
  const [selectedDialect, setSelectedDialect] = useState("darija");
  const [playingPhrase, setPlayingPhrase] = useState(null);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const speechRef = useRef(null);
  const { t } = useTranslation();
  const selected = `morocco.dialects.items.${selectedDialect}`;
  const examples = t(`${selected}.examples`, { returnObjects: true });

  const stopPhrase = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speechRef.current = null;
    setPlayingPhrase(null);
  };

  useEffect(
    () => () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    },
    [],
  );

  const selectDialect = (dialect) => {
    stopPhrase();
    setAudioError(false);
    setSelectedDialect(dialect);
  };

  const playPhrase = (example) => {
    if (playingPhrase === example.id) {
      stopPhrase();
      setAudioError(false);
      return;
    }

    stopPhrase();
    setAudioError(false);
    const audioFile = dialectAudioFiles[selectedDialect]?.[example.id];
    if (audioFile) {
      const audio = new Audio(
        `${import.meta.env.BASE_URL}audio/marocco-dialects/${audioFile}`,
      );
      audioRef.current = audio;
      audio.addEventListener("ended", () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
          setPlayingPhrase(null);
        }
      });
      audio.addEventListener("error", () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
          setPlayingPhrase(null);
          setAudioError(true);
        }
      });

      setPlayingPhrase(example.id);
      audio.play().catch(() => {
        if (audioRef.current === audio) {
          audioRef.current = null;
          setPlayingPhrase(null);
          setAudioError(true);
        }
      });
      return;
    }

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      setAudioError(true);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(example.spoken);
    utterance.lang = example.speechLanguage;
    const languageCode = example.speechLanguage.split("-")[0].toLowerCase();
    const voice = window.speechSynthesis
      .getVoices()
      .find((candidate) =>
        candidate.lang.toLowerCase().startsWith(`${languageCode}-`),
      );
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (speechRef.current === utterance) {
        speechRef.current = null;
        setPlayingPhrase(null);
      }
    };
    utterance.onerror = () => {
      if (speechRef.current === utterance) {
        speechRef.current = null;
        setPlayingPhrase(null);
        setAudioError(true);
      }
    };

    speechRef.current = utterance;
    setPlayingPhrase(example.id);
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      speechRef.current = null;
      setPlayingPhrase(null);
      setAudioError(true);
    }
  };

  return (
    <main className="morocco-content morocco-dialects-page">
      <section
        className="morocco-dialects"
        aria-labelledby="morocco-dialects-title"
      >
        <header className="morocco-section-heading morocco-dialects-heading">
          <p className="morocco-section-label">
            {t("morocco.dialects.eyebrow")}
          </p>
          <h2 id="morocco-dialects-title">
            {t("morocco.dialects.title")}
          </h2>
          <p>{t("morocco.dialects.intro")}</p>
        </header>

        <div className="morocco-dialects-layout">
          <nav
            className="morocco-dialect-list"
            aria-label={t("morocco.dialects.listLabel")}
          >
            <h3>{t("morocco.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="morocco-dialect-group" key={group.id}>
                <h4>{t(`morocco.dialects.regions.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="morocco-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => selectDialect(dialect)}
                  >
                    <span>{t(`morocco.dialects.items.${dialect}.name`)}</span>
                    <span>{t(`morocco.dialects.items.${dialect}.area`)}</span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="morocco-dialect-detail" aria-live="polite">
            <p className="morocco-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="morocco-dialect-family">
              {t("morocco.dialects.classificationLabel")}:{" "}
              {t(`${selected}.classification`)}
            </p>
            <p className="morocco-dialect-description">
              <MoroccoTermHighlight>
                {t(`${selected}.description`)}
              </MoroccoTermHighlight>
            </p>

            <div className="morocco-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("morocco.dialects.exampleTitle")}
              </h4>
              <div className="morocco-dialect-phrases">
                {examples.map((example) => {
                  const isPlaying = playingPhrase === example.id;
                  return (
                    <div
                      className="morocco-dialect-phrase-card"
                      key={example.id}
                    >
                      <div className="morocco-dialect-script">
                        <span>{t("morocco.dialects.originalScriptLabel")}</span>
                        <p className="morocco-dialect-phrase">
                          {example.phrase}
                        </p>
                      </div>
                      <div className="morocco-dialect-pronunciation">
                        <p className="morocco-dialect-reading">
                          {example.reading}
                        </p>
                        <button
                          className="morocco-dialect-audio"
                          type="button"
                          aria-label={t(
                            isPlaying
                              ? "morocco.dialects.stop"
                              : "morocco.dialects.listen",
                            { phrase: example.reading },
                          )}
                          aria-pressed={isPlaying}
                          onClick={() => playPhrase(example)}
                        >
                          {isPlaying ? (
                            <FiVolumeX aria-hidden="true" />
                          ) : (
                            <FiVolume2 aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      <div className="morocco-dialect-translation">
                        <span>{t("morocco.dialects.translationLabel")}</span>
                        <p>{example.translation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="morocco-dialect-pronunciation-guide">
                <span>{t("morocco.dialects.pronunciationLabel")}</span>
                <p>{t(`${selected}.pronunciationGuide`)}</p>
              </div>
              <div className="morocco-dialect-pronunciation-guide">
                <span>{t("morocco.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="morocco-dialect-meaning">
                {t("morocco.dialects.meaningLabel")}:{" "}
                {t(`${selected}.meaning`)}
              </p>
              <div className="morocco-dialect-usage">
                <span>{t("morocco.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>
            <p className="morocco-dialect-note">
              {t("morocco.dialects.note")}
            </p>
            <p
              className="morocco-dialect-audio-note"
              role={audioError ? "alert" : undefined}
            >
              {t(
                audioError
                  ? "morocco.dialects.audioError"
                  : "morocco.dialects.audioNote",
              )}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default MoroccoDialects;
