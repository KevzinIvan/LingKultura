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

function BrazilDialects() {
  const [selectedDialect, setSelectedDialect] = useState("amazonian");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const utteranceRef = useRef(null);
  const { t } = useTranslation();
  const selected = `brazil.dialects.items.${selectedDialect}`;

  const stopPhrase = () => {
    utteranceRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  useEffect(
    () => () => {
      utteranceRef.current = null;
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

  const playPhrase = () => {
    if (isPlaying) {
      stopPhrase();
      setAudioError(false);
      return;
    }

    setAudioError(false);
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setAudioError(true);
      return;
    }

    stopPhrase();
    const utterance = new SpeechSynthesisUtterance(t(`${selected}.phrase`));
    utterance.lang = "pt-BR";
    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setIsPlaying(false);
      }
    };
    utterance.onerror = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setIsPlaying(false);
        setAudioError(true);
      }
    };

    utteranceRef.current = utterance;
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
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
