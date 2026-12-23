import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import JapanPageScroll from "./JapanPageScroll";
import JapanSummary from "./JapanSummary";
import "../../styles/japan/Japan.css";
import "../../styles/japan/Japan-responsive.css";
import "../../styles/japan/Japan-dialects.css";

const dialectGroups = [
  { id: "north", dialects: ["hokkaido", "tohoku"] },
  { id: "central", dialects: ["nagoya"] },
  { id: "west", dialects: ["kansai"] },
  { id: "south", dialects: ["hakata"] },
];

const dialectAudio = {
  hokkaido: "audio/japan-dialects/hokkaido.mp3",
  tohoku: "audio/japan-dialects/tohoku.mp3",
  nagoya: "audio/japan-dialects/nagoya.mp3",
  kansai: "audio/japan-dialects/kansai.mp3",
  hakata: "audio/japan-dialects/hakata.mp3",
};

function JapanDialects() {
  const [selectedDialect, setSelectedDialect] = useState("hokkaido");
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `japan.dialects.items.${selectedDialect}`;
  const audioSource = `${import.meta.env.BASE_URL}${dialectAudio[selectedDialect]}`;

  return (
    <JapanPageScroll>
      <JapanSummary />

      <main className="japan-content">
        <section
          className="japan-dialects"
          aria-labelledby="japan-dialects-title"
        >
          <header className="japan-dialects-heading">
            <p className="angka">{t("japan.dialects.eyebrow")}</p>
            <h2 id="japan-dialects-title">{t("japan.dialects.title")}</h2>
            <p>{t("japan.dialects.intro")}</p>
          </header>

          <div className="japan-dialects-layout">
            <nav
              className="japan-dialect-list"
              aria-label={t("japan.dialects.listLabel")}
            >
              <h3>{t("japan.dialects.listTitle")}</h3>
              {dialectGroups.map((group) => (
                <section className="japan-dialect-group" key={group.id}>
                  <h4>{t(`japan.dialects.groups.${group.id}`)}</h4>
                  {group.dialects.map((dialect) => (
                    <button
                      className="japan-dialect-option"
                      key={dialect}
                      type="button"
                      aria-pressed={selectedDialect === dialect}
                      onClick={() => setSelectedDialect(dialect)}
                    >
                      <span>{t(`japan.dialects.items.${dialect}.name`)}</span>
                      <span>
                        {t(`japan.dialects.items.${dialect}.area`)}
                      </span>
                    </button>
                  ))}
                </section>
              ))}
            </nav>

            <article className="japan-dialect-detail" aria-live="polite">
              <p className="japan-dialect-area">
                <FiMapPin aria-hidden="true" />
                {t(`${selected}.area`)}
              </p>
              <h3>{t(`${selected}.name`)}</h3>
              <p className="japan-dialect-description">
                {t(`${selected}.description`)}
              </p>

              <div className="japan-dialect-example">
                <h4>
                  <FiMessageCircle aria-hidden="true" />
                  {t("japan.dialects.exampleTitle")}
                </h4>
                <p className="japan-dialect-phrase">{t(`${selected}.phrase`)}</p>
                <div className="japan-dialect-pronunciation">
                  <p className="japan-dialect-reading">
                    {t(`${selected}.reading`)}
                  </p>
                  <button
                    className="japan-dialect-audio"
                    type="button"
                    aria-disabled={!audioSource}
                    aria-label={t("japan.dialects.listen")}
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
                <div className="japan-dialect-pronunciation-guide">
                  <span>{t("japan.dialects.pronunciationLabel")}</span>
                  <p>{t(`${selected}.pronunciationGuide`)}</p>
                </div>
                <div className="japan-dialect-standard">
                  <span>{t("japan.dialects.standardLabel")}</span>
                  <p>{t(`${selected}.standard`)}</p>
                </div>
                <p className="japan-dialect-meaning">
                  {t("japan.dialects.meaningLabel")}: {t(`${selected}.meaning`)}
                </p>
                <div className="japan-dialect-usage">
                  <span>{t("japan.dialects.usageLabel")}</span>
                  <p>{t(`${selected}.usage`)}</p>
                </div>
              </div>

              <p className="japan-dialect-note">
                {t("japan.dialects.note")}
              </p>
            </article>
          </div>
        </section>
      </main>
    </JapanPageScroll>
  );
}

export default JapanDialects;
