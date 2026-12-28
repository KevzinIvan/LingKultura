import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import chinaFlag from "../../assets/china/china-flag.svg";
import "../../styles/china/china-description.css";

function ChinaDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="china-description"
      aria-labelledby="china-description-title"
    >
      <div className="china-description-copy">
        <header className="china-description-heading">
          <p className="china-eyebrow">{t("china.descriptionEyebrow")}</p>
          <h2 id="china-description-title">
            {t("china.descriptionTitle")}
          </h2>
        </header>
        <p>{t("china.pageDescription")}</p>
        <NavLink className="china-dialect-link" to="/country/china/dialects">
          {t("common.exploreDialects", { country: t("china.title") })}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>
      <figure className="china-description-flag">
        <img src={chinaFlag} alt={t("china.flagAlt")} />
      </figure>
    </section>
  );
}

export default ChinaDescription;
