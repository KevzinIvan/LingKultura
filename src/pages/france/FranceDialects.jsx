import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import FranceTermHighlight from "./FranceTermHighlight";

const dialectGroups = [
  {
    id: "parisAndNorth",
    dialects: ["parisianFrench", "norman", "picard"],
  },
  { id: "east", dialects: ["alsatian"] },
  { id: "west", dialects: ["breton"] },
  { id: "southAndCorsica", dialects: ["occitan", "corsican", "provencal"] },
];

const dialectAudioFiles = {
  parisianFrench: "Ça-va.mp3",
  norman: "Boujou.mp3",
  picard: "Ch'est-biau.mp3",
  alsatian: "Güete-Morge.mp3",
  breton: "Demat.mp3",
  occitan: "Bonjorn.mp3",
  corsican: "Bonghjornu.mp3",
  provencal: "Adiéu.mp3",
};

function FranceDialects() {
  const [selectedDialect, setSelectedDialect] = useState("parisianFrench");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `france.dialects.items.${selectedDialect}`;

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const selectDialect = (dialect) => {
    stopAudio();
    setAudioError(false);
    setSelectedDialect(dialect);
  };

  const playPhraseAudio = () => {
    setAudioError(false);
    stopAudio();

    const audioFile = dialectAudioFiles[selectedDialect];
    if (!audioFile) {
      setAudioError(true);
      return;
    }

    const src = `${import.meta.env.BASE_URL}audio/france-dialects/${encodeURIComponent(audioFile)}`;
    const audio = new Audio(src);
    audioRef.current = audio;

    audio.addEventListener("ended", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsPlaying(false);
      }
    });

    audio.addEventListener("error", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsPlaying(false);
        setAudioError(true);
      }
    });

    setIsPlaying(true);
    audio.play().catch(() => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsPlaying(false);
        setAudioError(true);
      }
    });
  };

  return (
    <main className="france-content france-dialects-page">
      <section
        className="france-dialects"
        aria-labelledby="france-dialects-title"
      >
        <header className="france-section-heading france-dialects-heading">
          <p className="france-section-label">
            {t("france.dialects.eyebrow")}
          </p>
          <h2 id="france-dialects-title">
            {t("france.dialects.title")}
          </h2>
          <p>{t("france.dialects.intro")}</p>
        </header>

        <div className="france-dialects-layout">
          <nav
            className="france-dialect-list"
            aria-label={t("france.dialects.listLabel")}
          >
            <h3>{t("france.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="france-dialect-group" key={group.id}>
                <h4>{t(`france.dialects.regions.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="france-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => selectDialect(dialect)}
                  >
                    <span>{t(`france.dialects.items.${dialect}.name`)}</span>
                    <span>{t(`france.dialects.items.${dialect}.area`)}</span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="france-dialect-detail" aria-live="polite">
            <p className="france-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="france-dialect-family">
              {t("france.dialects.classificationLabel")}:{" "}
              {t(`${selected}.classification`)}
            </p>
            <p className="france-dialect-description">
              <FranceTermHighlight>
                {t(`${selected}.description`)}
              </FranceTermHighlight>
            </p>

            <div className="france-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("france.dialects.exampleTitle")}
              </h4>
              <div className="france-dialect-script">
                <span>{t("france.dialects.originalScriptLabel")}</span>
                <p className="france-dialect-phrase">
                  {t(`${selected}.phrase`)}
                </p>
              </div>
              <div className="france-dialect-pronunciation">
                <p className="france-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="france-dialect-audio"
                  type="button"
                  aria-label={t("france.dialects.listen")}
                  aria-pressed={isPlaying}
                  onClick={playPhraseAudio}
                >
                  <FiVolume2 aria-hidden="true" />
                </button>
              </div>
              <div className="france-dialect-pronunciation-guide">
                <span>{t("france.dialects.pronunciationLabel")}</span>
                <p>{t(`${selected}.pronunciationGuide`)}</p>
              </div>
              <div className="france-dialect-translation">
                <span>{t("france.dialects.englishLabel")}</span>
                <p>{t(`${selected}.english`)}</p>
              </div>
              <div className="france-dialect-standard">
                <span>{t("france.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="france-dialect-meaning">
                {t("france.dialects.meaningLabel")}:{" "}
                {t(`${selected}.meaning`)}
              </p>
              <div className="france-dialect-usage">
                <span>{t("france.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>
            <p className="france-dialect-note">{t("france.dialects.note")}</p>
            <p
              className="france-dialect-audio-note"
              role={audioError ? "alert" : undefined}
            >
              {t(
                audioError
                  ? "france.dialects.audioError"
                  : "france.dialects.audioNote",
              )}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default FranceDialects;
