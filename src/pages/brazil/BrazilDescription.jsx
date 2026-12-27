import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import BrazilTermHighlight from "./BrazilTermHighlight";

function BrazilDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="brazil-description"
      id="brazil-description"
      aria-labelledby="brazil-description-title"
    >
      <div className="brazil-description-copy">
        <p className="brazil-section-label">{t("brazil.description.eyebrow")}</p>
        <h2 id="brazil-description-title">
          {t("brazil.description.title")}
        </h2>
        <p>
          <BrazilTermHighlight>
            {t("brazil.description.copy")}
          </BrazilTermHighlight>
        </p>
        <NavLink className="brazil-dialect-link" to="/country/brazil/dialects">
          {t("brazil.description.dialectLink")}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>

      <figure className="brazil-flag-figure">
        <div
          className="brazil-flag"
          role="img"
          aria-label={t("brazil.description.flagAlt")}
        >
        </div>
        <figcaption>Ordem e Progresso</figcaption>
      </figure>
    </section>
  );
}

export default BrazilDescription;
