import { useTranslation } from "react-i18next";
import { FaLandmark } from "react-icons/fa";
import { FiBookOpen, FiCoffee, FiMusic } from "react-icons/fi";
import cuisineImage from "../../assets/brazil/cuisine/moqueca.webp";
import architectureImage from "../../assets/brazil/landmarks/brasilia-cathedral.webp";
import fashionImage from "../../assets/brazil/cuisine/pao-de-queijo.webp";
import celebrationsImage from "../../assets/brazil/festivals/carnaval-recife.webp";
import BrazilTermHighlight from "./BrazilTermHighlight";

const pillars = [
  { id: "cuisine", Icon: FiCoffee, image: cuisineImage },
  { id: "artArchitecture", Icon: FaLandmark, image: architectureImage },
  { id: "fashionLanguage", Icon: FiBookOpen, image: fashionImage },
  { id: "festivals", Icon: FiMusic, image: celebrationsImage },
];

function BrazilPillars() {
  const { t } = useTranslation();

  return (
    <section className="brazil-pillars" aria-labelledby="brazil-pillars-title">
      <header className="brazil-pillars-heading">
        <p className="brazil-eyebrow">{t("brazil.pillars.eyebrow")}</p>
        <h2 id="brazil-pillars-title">{t("brazil.pillars.title")}</h2>
        <p>{t("brazil.pillars.note")}</p>
      </header>

      <div className="brazil-pillar-grid">
        {pillars.map(({ id, Icon, image }) => (
          <article
            className="brazil-pillar-card"
            key={id}
            style={{ "--brazil-pillar-image": `url("${image}")` }}
          >
            <Icon className="brazil-pillar-icon" aria-hidden="true" />
            <p className="brazil-pillar-category">
              {t(`brazil.pillars.items.${id}.category`)}
            </p>
            <h3>{t(`brazil.pillars.items.${id}.name`)}</h3>
            <p className="brazil-pillar-description">
              <BrazilTermHighlight>
                {t(`brazil.pillars.items.${id}.description`)}
              </BrazilTermHighlight>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BrazilPillars;
