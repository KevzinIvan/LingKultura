import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import "../../styles/indonesia/Indonesia-description.css";

function IndonesiaDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="indonesia-description"
      id="indonesia-overview"
      aria-labelledby="indonesia-description-title"
    >
      <div className="indonesia-description-copy">
        <header className="indonesia-description-heading">
          <p className="indonesia-kicker">
            {t("indonesia.descriptionEyebrow")}
          </p>
          <h2 id="indonesia-description-title">
            {t("indonesia.descriptionTitle")}
          </h2>
        </header>
        <p>{t("indonesia.pageDescription")}</p>
        <NavLink
          className="indonesia-dialect-link"
          to="/country/indonesia/dialects"
        >
          {t("common.exploreDialects", { country: t("indonesia.title") })}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>

      <figure className="indonesia-flag-figure">
        <div
          className="indonesia-flag"
          role="img"
          aria-label={t("indonesia.flagAlt")}
        >
          <span />
          <span />
        </div>
      </figure>
    </section>
  );
}

export default IndonesiaDescription;
