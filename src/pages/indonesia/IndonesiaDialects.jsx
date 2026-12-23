import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import "../../styles/indonesia/Indonesia-dialects.css";

const dialectGroups = [
  { id: "west", dialects: ["sundanese", "minangkabau"] },
  { id: "central", dialects: ["javanese"] },
  { id: "east", dialects: ["balinese", "papuanMalay"] },
];

const dialectAudio = {
  sundanese: "audio/indonesia-dialects/Sundanese.mp3",
  minangkabau: "audio/indonesia-dialects/Minangkabau.mp3",
  javanese: "audio/indonesia-dialects/Javanese.mp3",
  balinese: "audio/indonesia-dialects/Balinese.mp3",
  papuanMalay: "audio/indonesia-dialects/Papuan.mp3",
};

function IndonesiaDialects() {
  const [selectedDialect, setSelectedDialect] = useState("sundanese");
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `indonesia.dialects.items.${selectedDialect}`;
  const audioSource = `${import.meta.env.BASE_URL}${dialectAudio[selectedDialect]}`;

  return (
    <main className="indonesia-content">
      <section
        className="indonesia-dialects"
        aria-labelledby="indonesia-dialects-title"
      >
        <header className="indonesia-dialects-heading">
          <p className="indonesia-kicker">{t("indonesia.dialects.eyebrow")}</p>
          <h2 id="indonesia-dialects-title">
            {t("indonesia.dialects.title")}
          </h2>
          <p>{t("indonesia.dialects.intro")}</p>
        </header>

        <div className="indonesia-dialects-layout">
          <nav
            className="indonesia-dialect-list"
            aria-label={t("indonesia.dialects.listLabel")}
          >
            <h3>{t("indonesia.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="indonesia-dialect-group" key={group.id}>
                <h4>{t(`indonesia.dialects.groups.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="indonesia-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => setSelectedDialect(dialect)}
                  >
                    <span>
                      {t(`indonesia.dialects.items.${dialect}.name`)}
                    </span>
                    <span>
                      {t(`indonesia.dialects.items.${dialect}.area`)}
                    </span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="indonesia-dialect-detail" aria-live="polite">
            <p className="indonesia-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="indonesia-dialect-description">
              {t(`${selected}.description`)}
            </p>

            <div className="indonesia-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("indonesia.dialects.exampleTitle")}
              </h4>
              <p className="indonesia-dialect-phrase">
                {t(`${selected}.phrase`)}
              </p>
              <div className="indonesia-dialect-pronunciation">
                <p className="indonesia-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="indonesia-dialect-audio"
                  type="button"
                  aria-disabled={!audioSource}
                  aria-label={t("indonesia.dialects.listen")}
                  onClick={() => {
                    if (audioSource) {
                      audioRef.current?.play();
                    }
                  }}
                >
                  <FiVolume2 aria-hidden="true" />
                </button>
                {audioSource ? (
                  <audio
                    key={selectedDialect}
                    ref={audioRef}
                    src={audioSource}
                    preload="none"
                  />
                ) : null}
              </div>
              <div className="indonesia-dialect-pronunciation-guide">
                <span>{t("indonesia.dialects.pronunciationLabel")}</span>
                <p>{t(`${selected}.pronunciationGuide`)}</p>
              </div>
              <div className="indonesia-dialect-standard">
                <span>{t("indonesia.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="indonesia-dialect-meaning">
                {t("indonesia.dialects.meaningLabel")}:{" "}
                {t(`${selected}.meaning`)}
              </p>
              <div className="indonesia-dialect-usage">
                <span>{t("indonesia.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>

            <p className="indonesia-dialect-note">
              {t("indonesia.dialects.note")}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default IndonesiaDialects;
