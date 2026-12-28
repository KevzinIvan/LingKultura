import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import MoroccoTermHighlight from "./MoroccoTermHighlight";

function MoroccoDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="morocco-description"
      id="morocco-description"
      aria-labelledby="morocco-description-title"
    >
      <div className="morocco-description-copy">
        <p className="morocco-section-label">{t("morocco.description.eyebrow")}</p>
        <h2 id="morocco-description-title">
          {t("morocco.description.title")}
        </h2>
        <p>
          <MoroccoTermHighlight>
            {t("morocco.description.copy")}
          </MoroccoTermHighlight>
        </p>
        <NavLink className="morocco-dialect-link" to="/country/morocco/dialects">
          {t("morocco.description.dialectLink")}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>

      <figure className="morocco-flag-figure">
        <div
          className="morocco-flag"
          role="img"
          aria-label={t("morocco.description.flagAlt")}
        >
        </div>
        <figcaption lang="ar" dir="rtl">
          الله، الوطن، الملك
        </figcaption>
      </figure>
    </section>
  );
}

export default MoroccoDescription;
