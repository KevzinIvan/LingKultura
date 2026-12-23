import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiMessageCircle, FiVolume2 } from "react-icons/fi";
import "../../styles/korea/Korea-dialects.css";

const dialectGroups = [
  { id: "capital", dialects: ["seoul"] },
  { id: "southeast", dialects: ["busan"] },
  { id: "southwest", dialects: ["jeolla"] },
  { id: "central", dialects: ["chungcheong"] },
  { id: "island", dialects: ["jeju"] },
];

const dialectAudio = {
  seoul: "audio/korean-dialects/seoul.mp3",
  busan: "audio/korean-dialects/busan.mp3",
  jeolla: "audio/korean-dialects/jeolla.mp3",
  chungcheong: "audio/korean-dialects/chungcheong.mp3",
  jeju: "audio/korean-dialects/jeju.mp3",
};

function KoreaDialects() {
  const [selectedDialect, setSelectedDialect] = useState("seoul");
  const audioRef = useRef(null);
  const { t } = useTranslation();
  const selected = `korea.dialects.items.${selectedDialect}`;
  const audioSource = `${import.meta.env.BASE_URL}${dialectAudio[selectedDialect]}`;

  return (
    <main className="korea-content">
      <section
        className="korea-dialects"
        aria-labelledby="korea-dialects-title"
      >
        <header className="korea-dialects-heading">
          <p className="korea-eyebrow">{t("korea.dialects.eyebrow")}</p>
          <h2 id="korea-dialects-title">{t("korea.dialects.title")}</h2>
          <p>{t("korea.dialects.intro")}</p>
        </header>

        <div className="korea-dialects-layout">
          <nav
            className="korea-dialect-list"
            aria-label={t("korea.dialects.listLabel")}
          >
            <h3>{t("korea.dialects.listTitle")}</h3>
            {dialectGroups.map((group) => (
              <section className="korea-dialect-group" key={group.id}>
                <h4>{t(`korea.dialects.groups.${group.id}`)}</h4>
                {group.dialects.map((dialect) => (
                  <button
                    className="korea-dialect-option"
                    key={dialect}
                    type="button"
                    aria-pressed={selectedDialect === dialect}
                    onClick={() => setSelectedDialect(dialect)}
                  >
                    <span>{t(`korea.dialects.items.${dialect}.name`)}</span>
                    <span>
                      {t(`korea.dialects.items.${dialect}.area`)}
                    </span>
                  </button>
                ))}
              </section>
            ))}
          </nav>

          <article className="korea-dialect-detail" aria-live="polite">
            <p className="korea-dialect-area">
              <FiMapPin aria-hidden="true" />
              {t(`${selected}.area`)}
            </p>
            <h3>{t(`${selected}.name`)}</h3>
            <p className="korea-dialect-description">
              {t(`${selected}.description`)}
            </p>

            <div className="korea-dialect-example">
              <h4>
                <FiMessageCircle aria-hidden="true" />
                {t("korea.dialects.exampleTitle")}
              </h4>
              <p className="korea-dialect-phrase">{t(`${selected}.phrase`)}</p>
              <div className="korea-dialect-pronunciation">
                <p className="korea-dialect-reading">
                  {t(`${selected}.reading`)}
                </p>
                <button
                  className="korea-dialect-audio"
                  type="button"
                  aria-disabled={!audioSource}
                  aria-label={t("korea.dialects.listen")}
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
              <div className="korea-dialect-pronunciation-guide">
                <span>{t("korea.dialects.pronunciationLabel")}</span>
                <p>{t(`${selected}.pronunciationGuide`)}</p>
              </div>
              <div className="korea-dialect-standard">
                <span>{t("korea.dialects.standardLabel")}</span>
                <p>{t(`${selected}.standard`)}</p>
              </div>
              <p className="korea-dialect-meaning">
                {t("korea.dialects.meaningLabel")}: {t(`${selected}.meaning`)}
              </p>
              <div className="korea-dialect-usage">
                <span>{t("korea.dialects.usageLabel")}</span>
                <p>{t(`${selected}.usage`)}</p>
              </div>
            </div>

            <p className="korea-dialect-note">
              {t("korea.dialects.note")}
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default KoreaDialects;
