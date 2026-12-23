import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import "../../styles/america/America-dialects.css";

const dialectGroups = [
  { id: "northeast", dialects: ["newEngland", "newYorkCity"] },
  { id: "south", dialects: ["southern", "appalachian"] },
  { id: "midwest", dialects: ["midwestern"] },
];

const dialectAudio = {
  newEngland: "audio/america-dialects/newengland.mp3",
  newYorkCity: "audio/america-dialects/newyorkcity.mp3",
  southern: "audio/america-dialects/southern.mp3",
  appalachian: "audio/america-dialects/appalachian.mp3",
  midwestern: "audio/america-dialects/midwestern.mp3",
};


function AmericaDialects() {
  const [selectedDialect, setSelectedDialect] = useState("newEngland");
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `america.dialects.items.${selectedDialect}`;
  const audioSource = `${import.meta.env.BASE_URL}${dialectAudio[selectedDialect]}`;

  return (
    <main className="america-content">
      <section
        className="america-dialects"
        aria-labelledby="america-dialects-title"
      >
        <header className="america-dialects-heading">
          <p className="america-kicker">{t("america.dialects.eyebrow")}</p>
          <h2 id="america-dialects-title">{t("america.dialects.title")}</h2>
          <p>{t("america.dialects.intro")}</p>
        </header>

        <div className="america-dialects-layout">
          <nav
            className="america-dialect-list"
            aria-label={t("america.dialects.listLabel")}
          >
            <h3>{t("america.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="america-dialect-group" key={group.id}>
                <h4>{t(`america.dialects.groups.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="america-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => setSelectedDialect(dialect)}
                  >
                    <span>{t(`america.dialects.items.${dialect}.name`)}</span>
                    <span>{t(`america.dialects.items.${dialect}.area`)}</span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="america-dialect-detail" aria-live="polite">
            <p className="america-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="america-dialect-description">
              {t(`${selected}.description`)}
            </p>

            <div className="america-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("america.dialects.exampleTitle")}
              </h4>
              <p className="america-dialect-phrase">{t(`${selected}.phrase`)}</p>
              <div className="america-dialect-pronunciation">
                <p className="america-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="america-dialect-audio"
                  type="button"
                  aria-disabled={!audioSource}
                  aria-label={t("america.dialects.listen")}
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
              <div className="america-dialect-standard">
                <span>{t("america.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="america-dialect-meaning">
                {t("america.dialects.meaningLabel")}: {t(`${selected}.meaning`)}
              </p>
              <div className="america-dialect-usage">
                <span>{t("america.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>

            <p className="america-dialect-note">
              {t("america.dialects.note")}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default AmericaDialects;
