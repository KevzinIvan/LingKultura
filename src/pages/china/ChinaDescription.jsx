import { useTranslation } from "react-i18next";
import chinaFlag from "../../assets/china/china-flag.svg";
import "../../styles/china/ChinaDescription.css";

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
      </div>
      <figure className="china-description-flag">
        <img src={chinaFlag} alt={t("china.flagAlt")} />
      </figure>
    </section>
  );
}

export default ChinaDescription;
