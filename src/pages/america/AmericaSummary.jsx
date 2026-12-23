import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import newYorkWinterImage from "../../assets/America/hero-new-york-winter.webp";
import AmericaNavbar from "./AmericaNavbar";
import AmericaSnowfall from "./AmericaSnowfall";

function AmericaSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();
  const facts = ["capital", "language", "region", "states"];

  useEffect(() => {
    if (!summaryElement) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".america-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="america-summary"
      ref={setSummaryElement}
      style={{ "--america-hero-image": `url("${newYorkWinterImage}")` }}
    >
      <AmericaSnowfall active={isSummaryVisible} />
      <AmericaNavbar />

      <div className="america-summary-inner">
        <header className="america-intro">
          <p className="america-eyebrow">{t("america.eyebrow")}</p>
          <h1>
            {t("america.title")}
            <span>.</span>
          </h1>
          <p className="america-lead">{t("america.intro")}</p>
        </header>

        <dl className="america-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`america.facts.${fact}.label`)}</dt>
              <dd>{t(`america.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default AmericaSummary;
