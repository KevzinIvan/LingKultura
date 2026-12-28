import { useTranslation } from "react-i18next";
import { FiCompass, FiMapPin, FiSun, FiWind } from "react-icons/fi";
import sydneyImage from "../../assets/Australia.webp";
import uluruImage from "../../assets/Australia/landmarks/uluru.webp";
import reefImage from "../../assets/Australia/landmarks/great-barrier-reef.webp";
import apostlesImage from "../../assets/Australia/landmarks/twelve-apostles.webp";

const regions = [
  { id: "sydney", Icon: FiMapPin, image: sydneyImage },
  { id: "redCentre", Icon: FiSun, image: uluruImage },
  { id: "tropicalNorth", Icon: FiWind, image: reefImage },
  { id: "southernCoast", Icon: FiCompass, image: apostlesImage },
];

function AustraliaRegions() {
  const { t } = useTranslation();

  return (
    <section
      className="australia-regions"
      id="australia-regions"
      aria-labelledby="australia-regions-title"
    >
      <header className="australia-section-heading">
        <p className="australia-kicker">{t("australia.regions.eyebrow")}</p>
        <h2 id="australia-regions-title">
          {t("australia.regions.title")}
        </h2>
        <p>{t("australia.regions.note")}</p>
      </header>

      <div className="australia-region-grid">
        {regions.map(({ id, Icon, image }) => (
          <article
            className="australia-region-card"
            key={id}
            style={{ "--australia-region-image": `url("${image}")` }}
          >
            <Icon className="australia-region-icon" aria-hidden="true" />
            <p className="australia-region-period">
              {t(`australia.regions.items.${id}.period`)}
            </p>
            <h3>{t(`australia.regions.items.${id}.name`)}</h3>
            <p className="australia-region-description">
              {t(`australia.regions.items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AustraliaRegions;
