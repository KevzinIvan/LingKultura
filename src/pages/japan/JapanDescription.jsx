import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import japanFlag from "../../assets/japan/Flag_of_Japan.svg.webp";
import "../../styles/japan/japan-description.css";

function JapanDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="japan-description"
      aria-labelledby="japan-description-title"
    >
      <div className="japan-description-copy">
        <header className="japan-description-heading">
          <p className="angka">{t("japan.descriptionEyebrow")}</p>
          <h2 id="japan-description-title">
            {t("japan.descriptionTitle")}
          </h2>
        </header>
        <p>{t("japan.pageDescription")}</p>
        <NavLink className="japan-dialect-link" to="/dialects">
          {t("common.exploreDialects", { country: t("japan.title") })}
          <FiArrowUpRight aria-hidden="true" />
        </NavLink>
      </div>
      <figure className="japan-description-flag">
        <img src={japanFlag} alt={t("japan.flagAlt")} />
      </figure>
    </section>
  );
}

export default JapanDescription;