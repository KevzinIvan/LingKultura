import { useTranslation } from "react-i18next";

function AmericaDescription() {
  const { t } = useTranslation();

  return (
    <section
      className="america-description"
      aria-labelledby="america-description-title"
    >
      <div className="america-description-copy">
        <header className="america-description-heading">
          <p className="america-kicker">
            {t("america.descriptionEyebrow")}
          </p>
          <h2 id="america-description-title">
            {t("america.descriptionTitle")}
          </h2>
        </header>
        <p>{t("america.pageDescription")}</p>
      </div>
      <figure className="america-flag-figure">
        <div
          className="america-flag"
          role="img"
          aria-label={t("america.flagAlt")}
        >
          <span className="america-flag-canton" />
        </div>
      </figure>
    </section>
  );
}

export default AmericaDescription;
