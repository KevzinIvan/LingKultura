import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";

const varieties = ["everyday", "broad", "aboriginal", "slang"];
const varietyAudioFiles = {
  everyday: "Everyday.mp3",
  broad: "Informal.mp3",
  aboriginal: "Aboriginal.mp3",
  slang: "colloquial.mp3",
};

function AustraliaDialects() {
  const [selectedVariety, setSelectedVariety] = useState("everyday");
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `australia.dialects.items.${selectedVariety}`;

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };

  useEffect(
    () => () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    },
    [],
  );

  const playPhrase = () => {
    stopAudio();
    setAudioError(false);

    const audio = new Audio(
      `${import.meta.env.BASE_URL}audio/australia-dialects/${encodeURIComponent(
        varietyAudioFiles[selectedVariety],
      )}`,
    );
    audioRef.current = audio;
    audio.addEventListener("ended", () => {
      if (audioRef.current === audio) audioRef.current = null;
    });
    audio.addEventListener("error", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setAudioError(true);
      }
    });

    audio.play().catch(() => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setAudioError(true);
      }
    });
  };

  const selectVariety = (variety) => {
    stopAudio();
    setAudioError(false);
    setSelectedVariety(variety);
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
                onClick={() => selectVariety(variety)}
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

            <p
              className="australia-dialect-note"
              role={audioError ? "alert" : undefined}
            >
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
