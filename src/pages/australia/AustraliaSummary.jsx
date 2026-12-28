import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import australiaImage from "../../assets/Australia.webp";
import AustraliaNavbar from "./AustraliaNavbar";

const facts = ["capital", "language", "region", "states"];
const wattles = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  style: {
    left: `${(index * 43) % 98}%`,
    width: `${3 + (index % 4)}px`,
    height: `${3 + (index % 4)}px`,
    opacity: 0.38 + (index % 5) * 0.1,
    animationDelay: `-${(index * 5) % 24}s`,
    animationDuration: `${14 + (index % 13)}s`,
    "--wattle-drift": `${((index % 9) - 4) * 15}px`,
  },
}));

function AustraliaSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (!summaryElement) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".australia-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="australia-summary"
      ref={setSummaryElement}
      style={{ "--australia-hero-image": `url("${australiaImage}")` }}
    >
      {isSummaryVisible ? (
        <div className="australia-wattle" aria-hidden="true">
          {wattles.map(({ id, style }) => (
            <span key={id} style={style} />
          ))}
        </div>
      ) : null}
      <AustraliaNavbar />

      <div className="australia-summary-inner">
        <header className="australia-intro">
          <p className="australia-eyebrow">{t("australia.eyebrow")}</p>
          <h1>
            {t("australia.title")}
            <span className="australia-title-mark" aria-hidden="true" />
          </h1>
          <p className="australia-lead">{t("australia.intro")}</p>
        </header>

        <dl className="australia-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`australia.facts.${fact}.label`)}</dt>
              <dd>{t(`australia.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default AustraliaSummary;
