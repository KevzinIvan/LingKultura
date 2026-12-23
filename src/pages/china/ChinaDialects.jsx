import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import "../../styles/china/China-dialects.css";

const dialectGroups = [
  { id: "north", dialects: ["beijing", "dongbei"] },
  { id: "east", dialects: ["shanghai"] },
  { id: "southwest", dialects: ["sichuan"] },
  { id: "south", dialects: ["cantonese"] },
];

const dialectAudio = {
  beijing: "audio/china-dialects/beijing.mp3",
  dongbei: "audio/china-dialects/northeastern.mp3",
  shanghai: "audio/china-dialects/shanghainese.mp3",
  sichuan: "audio/china-dialects/sichuanese.mp3",
  cantonese: "audio/china-dialects/cantonese.mp3",
};

function ChinaDialects() {
  const [selectedDialect, setSelectedDialect] = useState("beijing");
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `china.dialects.items.${selectedDialect}`;
  const audioSource = `${import.meta.env.BASE_URL}${dialectAudio[selectedDialect]}`;

  return (
    <main className="china-content">
      <section
        className="china-dialects"
        aria-labelledby="china-dialects-title"
      >
          <header className="china-dialects-heading">
            <p className="china-eyebrow">{t("china.dialects.eyebrow")}</p>
            <h2 id="china-dialects-title">{t("china.dialects.title")}</h2>
            <p>{t("china.dialects.intro")}</p>
          </header>

          <div className="china-dialects-layout">
            <nav
              className="china-dialect-list"
              aria-label={t("china.dialects.listLabel")}
            >
              <h3>{t("china.dialects.listTitle")}</h3>
              {dialectGroups.map((group) => (
                <section className="china-dialect-group" key={group.id}>
                  <h4>{t(`china.dialects.groups.${group.id}`)}</h4>
                  {group.dialects.map((dialect) => (
                    <button
                      className="china-dialect-option"
                      key={dialect}
                      type="button"
                      aria-pressed={selectedDialect === dialect}
                      onClick={() => setSelectedDialect(dialect)}
                    >
                      <span>{t(`china.dialects.items.${dialect}.name`)}</span>
                      <span>
                        {t(`china.dialects.items.${dialect}.area`)}
                      </span>
                    </button>
                  ))}
                </section>
              ))}
            </nav>

            <article className="china-dialect-detail" aria-live="polite">
              <p className="china-dialect-area">
                <FiMapPin aria-hidden="true" />
                {t(`${selected}.area`)}
              </p>
              <h3>{t(`${selected}.name`)}</h3>
              <p className="china-dialect-description">
                {t(`${selected}.description`)}
              </p>

              <div className="china-dialect-example">
                <h4>
                  <FiMessageCircle aria-hidden="true" />
                  {t("china.dialects.exampleTitle")}
                </h4>
                <p className="china-dialect-phrase">{t(`${selected}.phrase`)}</p>
                <div className="china-dialect-pronunciation">
                  <p className="china-dialect-reading">
                    {t(`${selected}.reading`)}
                  </p>
                  <button
                    className="china-dialect-audio"
                    type="button"
                    aria-disabled={!audioSource}
                    aria-label={t("china.dialects.listen")}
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
                      ref={audioRef}
                      src={audioSource}
                      preload="none"
                    />
                  ) : null}
                </div>
                <div className="china-dialect-pronunciation-guide">
                  <span>{t("china.dialects.pronunciationLabel")}</span>
                  <p>{t(`${selected}.pronunciationGuide`)}</p>
                </div>
                <div className="china-dialect-standard">
                  <span>{t("china.dialects.standardLabel")}</span>
                  <p>{t(`${selected}.standard`)}</p>
                </div>
                <p className="china-dialect-meaning">
                  {t("china.dialects.meaningLabel")}: {t(`${selected}.meaning`)}
                </p>
                <div className="china-dialect-usage">
                  <span>{t("china.dialects.usageLabel")}</span>
                  <p>{t(`${selected}.usage`)}</p>
                </div>
              </div>

              <p className="china-dialect-note">
                {t("china.dialects.note")}
              </p>
            </article>
          </div>
        </section>
      </main>
  );
}

export default ChinaDialects;
