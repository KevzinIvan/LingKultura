import { useTranslation } from "react-i18next";
import koreaFlag from "../../assets/korea/korea-flag.svg";
import "../../styles/korea/KoreaDescription.css";

function KoreaDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="korea-description"
      aria-labelledby="korea-description-title"
    >
      <div className="korea-description-copy">
        <header className="korea-description-heading">
          <p className="korea-eyebrow">{t("korea.descriptionEyebrow")}</p>
          <h2 id="korea-description-title">
            {t("korea.descriptionTitle")}
          </h2>
        </header>
        <p>{t("korea.pageDescription")}</p>
      </div>
      <figure className="korea-description-flag">
        <img src={koreaFlag} alt={t("korea.flagAlt")} />
      </figure>
    </section>
  );
}

export default KoreaDescription;
