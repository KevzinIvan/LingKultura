import { useTranslation } from "react-i18next";
import japanFlag from "../../assets/Japan/Flag_of_Japan.svg.webp";
import "../../styles/japan/JapanDescription.css";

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
      </div>
      <figure className="japan-description-flag">
        <img src={japanFlag} alt={t("japan.flagAlt")} />
      </figure>
    </section>
  );
}

export default JapanDescription;