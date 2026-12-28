import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";

const varieties = ["everyday", "broad", "aboriginal", "slang"];

function AustraliaDialects() {
  const [selectedVariety, setSelectedVariety] = useState("everyday");
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `australia.dialects.items.${selectedVariety}`;

  useEffect(
    () => () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    },
    [],
  );

  const playPhrase = () => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      setAudioError(true);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(t(`${selected}.phrase`));
    utterance.lang = "en-AU";
    utterance.onerror = () => setAudioError(true);
    utterance.onend = () => {
      if (audioRef.current === utterance) audioRef.current = null;
    };
    audioRef.current = utterance;
    setAudioError(false);
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      audioRef.current = null;
      setAudioError(true);
    }
  };

  return (
    <main className="australia-content australia-dialects-page">
      <section
        className="australia-dialects"
        aria-labelledby="australia-dialects-title"
      >
        <header className="australia-dialects-heading">
          <p className="australia-kicker">
            {t("australia.dialects.eyebrow")}
          </p>
          <h2 id="australia-dialects-title">
            {t("australia.dialects.title")}
          </h2>
          <p>{t("australia.dialects.intro")}</p>
        </header>

        <div className="australia-dialects-layout">
          <nav
            className="australia-dialect-list"
            aria-label={t("australia.dialects.listLabel")}
          >
            <h3>{t("australia.dialects.listTitle")}</h3>
            {varieties.map((variety) => (
              <button
                className="australia-dialect-option"
                key={variety}
                type="button"
                aria-pressed={selectedVariety === variety}
                onClick={() => {
                  window.speechSynthesis?.cancel();
                  audioRef.current = null;
                  setAudioError(false);
                  setSelectedVariety(variety);
                }}
              >
                <span>{t(`australia.dialects.items.${variety}.name`)}</span>
                <span>{t(`australia.dialects.items.${variety}.area`)}</span>
              </button>
            ))}
          </nav>

          <article className="australia-dialect-detail" aria-live="polite">
            <p className="australia-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="australia-dialect-description">
              {t(`${selected}.description`)}
            </p>

            <div className="australia-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("australia.dialects.exampleTitle")}
              </h4>
              <p className="australia-dialect-phrase">
                {t(`${selected}.phrase`)}
              </p>
              <div className="australia-dialect-pronunciation">
                <p className="australia-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="australia-dialect-audio"
                  type="button"
                  aria-label={t("australia.dialects.listen")}
                  onClick={playPhrase}
                >
                  <FiVolume2 aria-hidden="true" />
                </button>
              </div>
              <div className="australia-dialect-standard">
                <span>{t("australia.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="australia-dialect-meaning">
                {t("australia.dialects.meaningLabel")}:{" "}
                {t(`${selected}.meaning`)}
              </p>
              <div className="australia-dialect-usage">
                <span>{t("australia.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>

            <p className="australia-dialect-note">
              {audioError
                ? t("australia.dialects.audioError")
                : t("australia.dialects.note")}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default AustraliaDialects;
