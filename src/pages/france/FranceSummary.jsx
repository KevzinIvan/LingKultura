import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import franceImage from "../../assets/France.webp";
import FranceNavbar from "./FranceNavbar";

const facts = ["capital", "language", "region", "majorCities"];

const confetti = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  style: {
    left: `${(index * 41) % 98}%`,
    backgroundColor: [
      "var(--france-blue)",
      "var(--france-cream)",
      "var(--france-flag-red)",
    ][index % 3],
    animationDelay: `-${(index * 7) % 19}s`,
    animationDuration: `${12 + (index % 9)}s`,
    "--france-confetti-drift": `${((index % 9) - 4) * 12}px`,
    "--france-confetti-rotation": `${(index * 53) % 360}deg`,
  },
}));

function FranceSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (!summaryElement) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".france-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="france-summary"
      ref={setSummaryElement}
      style={{ "--france-hero-image": `url("${franceImage}")` }}
    >
      {isSummaryVisible ? (
        <div className="france-confetti" aria-hidden="true">
          {confetti.map(({ id, style }) => (
            <span key={id} style={style} />
          ))}
        </div>
      ) : null}

      <FranceNavbar />

      <div className="france-summary-inner">
        <header className="france-intro">
          <p className="france-eyebrow">{t("france.eyebrow")}</p>
          <h1>
            {t("france.title")}
            <span className="france-title-mark" aria-hidden="true" />
          </h1>
          <p className="france-lead">{t("france.intro")}</p>
        </header>

        <dl className="france-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`france.facts.${fact}.label`)}</dt>
              <dd>{t(`france.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}

export default FranceSummary;
