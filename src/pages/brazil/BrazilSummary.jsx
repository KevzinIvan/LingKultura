import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import brazilImage from "../../assets/Brazil.webp";
import BrazilNavbar from "./BrazilNavbar";

const facts = ["capital", "language", "region", "majorCities"];

const leaves = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  style: {
    left: `${(index * 41) % 98}%`,
    width: `${7 + (index % 5)}px`,
    height: `${5 + (index % 3)}px`,
    backgroundColor:
      index % 4 === 0 ? "var(--brazil-yellow)" : "var(--brazil-green)",
    animationDelay: `-${(index * 7) % 19}s`,
    animationDuration: `${16 + (index % 11)}s`,
    "--brazil-leaf-drift": `${((index % 9) - 4) * 18}px`,
    "--brazil-leaf-rotation": `${(index * 53) % 360}deg`,
  },
}));

function BrazilSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (!summaryElement) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".brazil-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <section
      className="brazil-summary"
      ref={setSummaryElement}
      style={{ "--brazil-hero-image": `url("${brazilImage}")` }}
    >
      {isSummaryVisible ? (
        <div className="brazil-leaf-particles" aria-hidden="true">
          {leaves.map(({ id, style }) => (
            <span key={id} style={style} />
          ))}
        </div>
      ) : null}

      <BrazilNavbar />

      <div className="brazil-summary-inner">
        <header className="brazil-intro">
          <p className="brazil-eyebrow">{t("brazil.eyebrow")}</p>
          <h1>
            {t("brazil.title")}
            <span className="brazil-title-mark" aria-hidden="true" />
          </h1>
          <p className="brazil-lead">{t("brazil.intro")}</p>
        </header>

        <dl className="brazil-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`brazil.facts.${fact}.label`)}</dt>
              <dd>{t(`brazil.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}

export default BrazilSummary;
