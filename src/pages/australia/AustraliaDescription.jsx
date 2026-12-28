import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import australiaFlag from "../../assets/Australia/Flag_of_Australia.webp";

function AustraliaDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="australia-description"
      id="australia-description"
      aria-labelledby="australia-description-title"
    >
      <div className="australia-description-copy">
        <p className="australia-section-label">
          {t("australia.description.eyebrow")}
        </p>
        <h2 id="australia-description-title">
          {t("australia.description.title")}
        </h2>
        <p>{t("australia.description.copy")}</p>
        <NavLink
          className="australia-dialect-link"
          to="/country/australia/dialects"
        >
          {t("australia.description.dialectLink")}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>

      <figure className="australia-flag-figure">
        <img
          className="australia-flag"
          src={australiaFlag}
          alt={t("australia.description.flagAlt")}
        />
        <figcaption>{t("australia.description.flagCaption")}</figcaption>
      </figure>
    </section>
  );
}

export default AustraliaDescription;
