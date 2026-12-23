import { useTranslation } from "react-i18next";
import { FiCompass, FiMapPin, FiMusic, FiSun } from "react-icons/fi";
import newYorkImage from "../../assets/America/regions/region-new-york.webp";
import newOrleansImage from "../../assets/America/regions/region-new-orleans.webp";
import chicagoImage from "../../assets/America/regions/region-chicago.webp";
import hawaiiImage from "../../assets/America/regions/region-hawaii.webp";

const regions = [
  { id: "northeast", Icon: FiMapPin, image: newYorkImage },
  { id: "south", Icon: FiMusic, image: newOrleansImage },
  { id: "midwest", Icon: FiCompass, image: chicagoImage },
  { id: "pacific", Icon: FiSun, image: hawaiiImage },
];

function AmericaRegions() {
  const { t } = useTranslation();

  return (
    <section
      className="america-regions"
      id="america-regions"
      aria-labelledby="america-regions-title"
    >
      <header className="america-section-heading">
        <p className="america-kicker">{t("america.regions.eyebrow")}</p>
        <h2 id="america-regions-title">{t("america.regions.title")}</h2>
        <p>{t("america.regions.note")}</p>
      </header>

      <div className="america-region-grid">
        {regions.map(({ id, Icon, image }) => (
          <article
            className="america-region-card"
            key={id}
            style={{ "--america-region-image": `url("${image}")` }}
          >
            <Icon className="america-region-icon" aria-hidden="true" />
            <p className="america-region-period">
              {t(`america.regions.items.${id}.period`)}
            </p>
            <h3>{t(`america.regions.items.${id}.name`)}</h3>
            <p className="america-region-description">
              {t(`america.regions.items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AmericaRegions;
