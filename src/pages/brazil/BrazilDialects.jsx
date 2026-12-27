import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import BrazilTermHighlight from "./BrazilTermHighlight";

const dialectGroups = [
  { id: "north", dialects: ["amazonian"] },
  { id: "northeast", dialects: ["northeastern", "baiano"] },
  { id: "southeast", dialects: ["carioca", "caipira"] },
  { id: "south", dialects: ["gaucho"] },
];

const dialectAudioFiles = {
  amazonian: "Amazonian.mp3",
  northeastern: "Northeastern.mp3",
  baiano: "Baiano.mp3",
  carioca: "Carioca.mp3",
  caipira: "Caipira.mp3",
  gaucho: "Southern.mp3",
};

function BrazilDialects() {
  const [selectedDialect, setSelectedDialect] = useState("amazonian");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `brazil.dialects.items.${selectedDialect}`;

  const stopPhrase = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(
    () => () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    },
    [],
  );

  const selectDialect = (dialect) => {
    stopPhrase();
    setAudioError(false);
    setSelectedDialect(dialect);
  };

  const playPhrase = () => {
    if (isPlaying) {
      stopPhrase();
      setAudioError(false);
      return;
    }

    setAudioError(false);
    stopPhrase();
    const audioFile = dialectAudioFiles[selectedDialect];
    const audio = new Audio(
      `${import.meta.env.BASE_URL}audio/brazil-dialects/${encodeURIComponent(audioFile)}`,
    );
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
    <main className="brazil-content brazil-dialects-page">
      <section className="brazil-dialects" aria-labelledby="brazil-dialects-title">
        <header className="brazil-section-heading brazil-dialects-heading">
          <p className="brazil-section-label">{t("brazil.dialects.eyebrow")}</p>
          <h2 id="brazil-dialects-title">{t("brazil.dialects.title")}</h2>
          <p>{t("brazil.dialects.intro")}</p>
        </header>

        <div className="brazil-dialects-layout">
          <nav
            className="brazil-dialect-list"
            aria-label={t("brazil.dialects.listLabel")}
          >
            <h3>{t("brazil.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="brazil-dialect-group" key={group.id}>
                <h4>{t(`brazil.dialects.regions.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="brazil-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => selectDialect(dialect)}
                  >
                    <span>{t(`brazil.dialects.items.${dialect}.name`)}</span>
                    <span>{t(`brazil.dialects.items.${dialect}.area`)}</span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="brazil-dialect-detail" aria-live="polite">
            <p className="brazil-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="brazil-dialect-family">
              {t("brazil.dialects.classificationLabel")}:{" "}
              {t(`${selected}.classification`)}
            </p>
            <p className="brazil-dialect-description">
              <BrazilTermHighlight>
                {t(`${selected}.description`)}
              </BrazilTermHighlight>
            </p>

            <div className="brazil-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("brazil.dialects.exampleTitle")}
              </h4>
              <div className="brazil-dialect-script">
                <span>{t("brazil.dialects.originalScriptLabel")}</span>
                <p className="brazil-dialect-phrase">
                  {t(`${selected}.phrase`)}
                </p>
              </div>
              <div className="brazil-dialect-pronunciation">
                <p className="brazil-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="brazil-dialect-audio"
                  type="button"
                  aria-label={t(
                    isPlaying
                      ? "brazil.dialects.stop"
                      : "brazil.dialects.listen",
                  )}
                  aria-pressed={isPlaying}
                  onClick={playPhrase}
                >
                  <FiVolume2 aria-hidden="true" />
                </button>
              </div>
              <div className="brazil-dialect-pronunciation-guide">
                <span>{t("brazil.dialects.pronunciationLabel")}</span>
                <p>{t(`${selected}.pronunciationGuide`)}</p>
              </div>
              <div className="brazil-dialect-translation">
                <span>{t("brazil.dialects.englishLabel")}</span>
                <p>{t(`${selected}.english`)}</p>
              </div>
              <div className="brazil-dialect-standard">
                <span>{t("brazil.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="brazil-dialect-meaning">
                {t("brazil.dialects.meaningLabel")}:{" "}
                {t(`${selected}.meaning`)}
              </p>
              <div className="brazil-dialect-usage">
                <span>{t("brazil.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>
            <p className="brazil-dialect-note">{t("brazil.dialects.note")}</p>
            <p
              className="brazil-dialect-audio-note"
              role={audioError ? "alert" : undefined}
            >
              {t(
                audioError
                  ? "brazil.dialects.audioError"
                  : "brazil.dialects.audioNote",
              )}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default BrazilDialects;
