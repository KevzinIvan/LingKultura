import { lazy, Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useExplorer } from "../context/ExplorerContext";
import { missions } from "../data/missions";
import "../styles/home.css";
import "../styles/home-sections.css";

const GlobeView = lazy(() => import("../components/Globe"));

function getHeroGlobeSize() {
  if (typeof window === "undefined") return 500;
  if (window.innerWidth > 960) return 500;
  return Math.min(420, Math.max(240, window.innerWidth - 40));
}

function Home() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || "id").startsWith("id")
    ? "id"
    : "en";
  const { completedMissions } = useExplorer();
  const featuredMissions = missions.filter((m) => m.featured).slice(0, 3);
  const [globeSize, setGlobeSize] = useState(getHeroGlobeSize);

  useEffect(() => {
    const handleResize = () => setGlobeSize(getHeroGlobeSize());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="app explorer-shell">
      <Navbar />

      <main className="home-editorial">
        {/* 1. HERO + INTERACTIVE 3D GLOBE */}
        <section className="welcome-hero">
          <div className="welcome-copy">
            <p className="eyebrow">{t("explorer.home.heroEyebrow")}</p>
            <h1>
              {t("explorer.home.heroTitleLine1")}
              <br />
              {t("explorer.home.heroTitleLine2")}
            </h1>
            <p className="welcome-lead">{t("explorer.home.heroSubtitle")}</p>

            <div className="welcome-actions">
              <Link to="/explore" className="btn-primary">
                {t("explorer.home.heroCta")}
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="welcome-globe">
            <Suspense fallback={<div className="globe-fallback" />}>
              <GlobeView
                width={globeSize}
                height={globeSize}
                initialAltitude={globeSize < 420 ? 2.1 : 1.85}
                zoomable={true}
                minDistance={340}
                maxDistance={500}
              />
            </Suspense>
          </div>
        </section>

        {/* 2. FEATURED MISSIONS (3 EDITORIAL LEARNING CARDS) */}
        <section className="home-missions-section">
          <div className="home-section-head">
            <h2>{t("explorer.home.featuredTitle")}</h2>
            <Link to="/missions" className="home-text-link">
              {t("explorer.home.viewAll")}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="home-missions-grid">
            {featuredMissions.map((mission) => {
              const isDone = Boolean(completedMissions[mission.id]);
              return (
                <article
                  key={mission.id}
                  className={`home-mission-card${isDone ? " is-done" : ""}`}
                >
                  <div className="hmc-meta-top">
                    <span>{t(`explorer.categories.${mission.category}`)}</span>
                    <span className="hmc-dot" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      {t("explorer.missions.points", { pts: mission.points })}
                    </span>
                  </div>

                  <h3>{mission.title[lang]}</h3>
                  <p className="hmc-desc">{mission.summary[lang]}</p>

                  <div className="hmc-footer">
                    <span className="hmc-info">
                      {t("explorer.missions.minutes", { min: mission.minutes })}
                      {" · "}
                      {t(`explorer.difficulty.${mission.difficulty}`)}
                    </span>

                    <Link to={`/missions/${mission.id}`} className="hmc-action">
                      {isDone ? (
                        <>
                          <FiCheck aria-hidden="true" />
                          {t("explorer.missions.viewStamp")}
                        </>
                      ) : (
                        <>
                          {t("explorer.missions.openDetail")}
                          <FiArrowRight aria-hidden="true" />
                        </>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. EDITORIAL LINGKULTURA REFERENCE STRIP */}
        <section className="atlas-strip">
          <div className="atlas-copy">
            <h2>{t("explorer.home.globeTitle")}</h2>
            <p>{t("explorer.home.globeDesc")}</p>
            <div className="atlas-countries">
              <Link to="/country/japan">Japan</Link>
              <Link to="/country/china">China</Link>
              <Link to="/country/korea">Korea</Link>
            </div>
          </div>

          <Link to="/explore" className="atlas-link">
            {t("explorer.home.exploreGlobe")}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
