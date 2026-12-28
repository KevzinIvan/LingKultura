import { useTranslation } from "react-i18next";
import { FaLandmark } from "react-icons/fa";
import { FiBookOpen, FiCoffee, FiMusic } from "react-icons/fi";
import cuisineImage from "../../assets/Morocco/cuisine/tagine.webp";
import architectureImage from "../../assets/Morocco/landmarks/hassan-ii-mosque.webp";
import fashionImage from "../../assets/Morocco/cuisine/mint-tea-pastries.webp";
import celebrationsImage from "../../assets/Morocco/festivals/tbourida.webp";
import MoroccoTermHighlight from "./MoroccoTermHighlight";

const pillars = [
  { id: "cuisine", Icon: FiCoffee, image: cuisineImage },
  { id: "artArchitecture", Icon: FaLandmark, image: architectureImage },
  { id: "fashionLanguage", Icon: FiBookOpen, image: fashionImage },
  { id: "festivals", Icon: FiMusic, image: celebrationsImage },
];

function MoroccoPillars() {
  const { t } = useTranslation();

  return (
    <section className="morocco-pillars" aria-labelledby="morocco-pillars-title">
      <header className="morocco-pillars-heading">
        <p className="morocco-eyebrow">{t("morocco.pillars.eyebrow")}</p>
        <h2 id="morocco-pillars-title">{t("morocco.pillars.title")}</h2>
        <p>{t("morocco.pillars.note")}</p>
      </header>

      <div className="morocco-pillar-grid">
        {pillars.map(({ id, Icon, image }) => (
          <article
            className="morocco-pillar-card"
            key={id}
            style={{ "--morocco-pillar-image": `url("${image}")` }}
          >
            <Icon className="morocco-pillar-icon" aria-hidden="true" />
            <p className="morocco-pillar-category">
              {t(`morocco.pillars.items.${id}.category`)}
            </p>
            <h3>{t(`morocco.pillars.items.${id}.name`)}</h3>
            <p className="morocco-pillar-description">
              <MoroccoTermHighlight>
                {t(`morocco.pillars.items.${id}.description`)}
              </MoroccoTermHighlight>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MoroccoPillars;
