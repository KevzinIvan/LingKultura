import { useTranslation } from "react-i18next";
import { FaLandmark } from "react-icons/fa";
import { FiBookOpen, FiCoffee, FiMusic } from "react-icons/fi";
import cuisineImage from "../../assets/France/cuisine/ratatouille.webp";
import architectureImage from "../../assets/France/landmarks/louvre.webp";
import fashionImage from "../../assets/France/highlights/fashion-language.webp";
import celebrationsImage from "../../assets/France/festivals/fete-de-la-musique.webp";
import FranceTermHighlight from "./FranceTermHighlight";

const pillars = [
  { id: "cuisine", Icon: FiCoffee, image: cuisineImage },
  { id: "artArchitecture", Icon: FaLandmark, image: architectureImage },
  { id: "fashionLanguage", Icon: FiBookOpen, image: fashionImage },
  { id: "festivals", Icon: FiMusic, image: celebrationsImage },
];

function FrancePillars() {
  const { t } = useTranslation();

  return (
    <section className="france-pillars" aria-labelledby="france-pillars-title">
      <header className="france-pillars-heading">
        <p className="france-eyebrow">{t("france.pillars.eyebrow")}</p>
        <h2 id="france-pillars-title">{t("france.pillars.title")}</h2>
        <p>{t("france.pillars.note")}</p>
      </header>

      <div className="france-pillar-grid">
        {pillars.map(({ id, Icon, image }) => (
          <article
            className="france-pillar-card"
            key={id}
            style={{ "--france-pillar-image": `url("${image}")` }}
          >
            <Icon className="france-pillar-icon" aria-hidden="true" />
            <p className="france-pillar-category">
              {t(`france.pillars.items.${id}.category`)}
            </p>
            <h3>{t(`france.pillars.items.${id}.name`)}</h3>
            <p className="france-pillar-description">
              <FranceTermHighlight>
                {t(`france.pillars.items.${id}.description`)}
              </FranceTermHighlight>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FrancePillars;
