import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import moroccoImage from "../../assets/Morocco.webp";
import MoroccoNavbar from "./MoroccoNavbar";

const facts = ["capital", "language", "region", "majorCities"];

const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  style: {
    left: `${(index * 37) % 98}%`,
    width: `${6 + (index % 4)}px`,
    height: `${6 + (index % 4)}px`,
    backgroundColor:
      index % 3 === 0
        ? "var(--morocco-green)"
        : index % 2 === 0
          ? "var(--morocco-red-soft)"
          : "var(--morocco-red)",
    animationDelay: `-${(index * 5) % 17}s`,
    animationDuration: `${12 + (index % 13)}s`,
    "--morocco-particle-drift": `${((index % 7) - 3) * 24}px`,
    "--morocco-particle-turn": `${(index * 47) % 360}deg`,
  },
}));

function MoroccoSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (!summaryElement) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".morocco-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="morocco-summary"
      ref={setSummaryElement}
      style={{ "--morocco-hero-image": `url("${moroccoImage}")` }}
    >
      {isSummaryVisible ? (
        <div className="morocco-mosaic-particles" aria-hidden="true">
          {particles.map(({ id, style }) => (
            <span key={id} style={style} />
          ))}
        </div>
      ) : null}

      <MoroccoNavbar />

      <div className="morocco-summary-inner">
        <header className="morocco-intro">
          <p className="morocco-eyebrow">{t("morocco.eyebrow")}</p>
          <h1>
            {t("morocco.title")}
            <span className="morocco-title-mark" aria-hidden="true" />
          </h1>
          <p className="morocco-lead">{t("morocco.intro")}</p>
        </header>

        <dl className="morocco-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`morocco.facts.${fact}.label`)}</dt>
              <dd>{t(`morocco.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}

export default MoroccoSummary;
