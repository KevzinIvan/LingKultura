import { useTranslation } from "react-i18next";
import {
  FiCompass,
  FiDroplet,
  FiHome,
  FiTriangle,
} from "react-icons/fi";
import rajaAmpatImage from "../../assets/Indonesia/Regions/region-raja-ampat.webp";
import torajaImage from "../../assets/Indonesia/Regions/region-toraja.webp";
import bromoImage from "../../assets/Indonesia/Regions/region-bromo.webp";
import tobaImage from "../../assets/Indonesia/Regions/region-toba.webp";
import "../../styles/indonesia/Indonesia-regions.css";

const regions = [
  { id: "sumatra", Icon: FiDroplet, image: tobaImage },
  { id: "java", Icon: FiTriangle, image: bromoImage },
  { id: "sulawesi", Icon: FiHome, image: torajaImage },
  { id: "papua", Icon: FiCompass, image: rajaAmpatImage },
];

function IndonesiaRegions() {
  const { t } = useTranslation();

  return (
    <section
      className="indonesia-regions"
      id="indonesia-regions"
      aria-labelledby="indonesia-regions-title"
    >
      <header className="indonesia-section-heading">
        <p className="indonesia-kicker">{t("indonesia.regions.eyebrow")}</p>
        <h2 id="indonesia-regions-title">{t("indonesia.regions.title")}</h2>
        <p>{t("indonesia.regions.note")}</p>
      </header>

      <div className="indonesia-region-grid">
        {regions.map(({ id, Icon, image }) => (
          <article
            className="indonesia-region-card"
            data-id={id}
            key={id}
            style={{ "--indonesia-region-background": `url("${image}")` }}
          >
            <Icon className="indonesia-region-icon" aria-hidden="true" />
            <p className="indonesia-region-period">
              {t(`indonesia.regions.items.${id}.period`)}
            </p>
            <h3>{t(`indonesia.regions.items.${id}.name`)}</h3>
            <p className="indonesia-region-description">
              {t(`indonesia.regions.items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default IndonesiaRegions;
