import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import greatWallImage from "../../assets/china/great-wall.webp";
import ChinaNavbar from "./ChinaNavbar";

function ChinaSummary() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(true);
  const { t } = useTranslation();
  const facts = ["capital", "language", "region", "majorCities"];

  useEffect(() => {
    if (!summaryElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.closest(".china-page-scroller") },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  useEffect(() => {
    if (!summaryElement || !isSummaryVisible) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let pond;
    let idleCallbackId;
    let fallbackTimeoutId;

    const loadPond = () => {
      import("koipond-sim")
        .then(({ createPond }) => {
          if (cancelled) return;

          pond = createPond({
            scene: "pond",
            time: "day",
            quality: 3,
            container: summaryElement,
            zIndex: 1,
          });
        })
        .catch((error) => {
          console.error("Failed to load the China pond animation.", error);
        });
    };

    if ("requestIdleCallback" in window) {
      idleCallbackId = window.requestIdleCallback(loadPond, { timeout: 1500 });
    } else {
      fallbackTimeoutId = window.setTimeout(loadPond, 600);
    }

    return () => {
      cancelled = true;
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback(idleCallbackId);
      }
      if (fallbackTimeoutId !== undefined) {
        window.clearTimeout(fallbackTimeoutId);
      }
      pond?.destroy();
    };
  }, [summaryElement, isSummaryVisible]);

  return (
    <section
      className="china-summary"
      ref={setSummaryElement}
      style={{ "--china-hero-image": `url("${greatWallImage}")` }}
    >
      <ChinaNavbar />

      <div className="china-summary-inner">
        <header className="china-intro">
          <p className="china-eyebrow">{t("china.eyebrow")}</p>
          <h1>
            {t("china.title")}
            <span>.</span>
          </h1>
          <p className="china-lead">{t("china.intro")}</p>
        </header>

        <dl className="china-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`china.facts.${fact}.label`)}</dt>
              <dd>{t(`china.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default ChinaSummary;
