import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import FranceTermHighlight from "./FranceTermHighlight";

function FranceDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="france-description"
      id="france-description"
      aria-labelledby="france-description-title"
    >
      <div className="france-description-copy">
        <p className="france-section-label">{t("france.description.eyebrow")}</p>
        <h2 id="france-description-title">
          {t("france.description.title")}
        </h2>
        <p>
          <FranceTermHighlight>
            {t("france.description.copy")}
          </FranceTermHighlight>
        </p>
        <NavLink className="france-dialect-link" to="/country/france/dialects">
          {t("france.description.dialectLink")}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>

      <figure className="france-flag-figure">
        <div
          className="france-flag"
          role="img"
          aria-label={t("france.description.flagAlt")}
        >
          <span />
          <span />
          <span />
        </div>
        <figcaption>Liberté · Égalité · Fraternité</figcaption>
      </figure>
    </section>
  );
}

export default FranceDescription;
