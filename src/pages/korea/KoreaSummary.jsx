import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import seoulAutumnImage from "../../assets/korea/seoul-autumn.webp";
import KoreaAutumnLeaves from "./KoreaAutumnLeaves";
import KoreaNavbar from "./KoreaNavbar";

function KoreaSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();
  const facts = ["capital", "language", "region", "majorCities"];

  useEffect(() => {
    if (!summaryElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".korea-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="korea-summary"
      ref={setSummaryElement}
      style={{ "--korea-hero-image": `url("${seoulAutumnImage}")` }}
    >
      <KoreaAutumnLeaves active={isSummaryVisible} count={42} />
      <KoreaNavbar />

      <div className="korea-summary-inner">
        <header className="korea-intro">
          <p className="korea-eyebrow">{t("korea.eyebrow")}</p>
          <h1>
            {t("korea.title")}
            <span>.</span>
          </h1>
          <p className="korea-lead">{t("korea.intro")}</p>
        </header>

        <dl className="korea-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`korea.facts.${fact}.label`)}</dt>
              <dd>{t(`korea.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default KoreaSummary;
