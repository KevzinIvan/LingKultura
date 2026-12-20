import { useTranslation } from "react-i18next";
import { FaHome } from "react-icons/fa";
import { FiBookOpen, FiCoffee, FiStar } from "react-icons/fi";
import hanbokImage from "../../assets/korea/highlights/hanbok.webp";
import hanokLivingImage from "../../assets/korea/highlights/hanok-living.webp";
import hangeulImage from "../../assets/korea/highlights/hangeul.webp";
import cafeCultureImage from "../../assets/korea/highlights/cafe-culture.webp";
import "../../styles/korea/Korea-seasons.css";

const highlights = [
  { id: "hanbok", Icon: FiStar, image: hanbokImage },
  { id: "hanok", Icon: FaHome, image: hanokLivingImage },
  { id: "hangeul", Icon: FiBookOpen, image: hangeulImage },
  { id: "cafe", Icon: FiCoffee, image: cafeCultureImage },
];

function KoreaSeasons() {
  const { t } = useTranslation();

  return (
    <section className="korea-seasons" aria-labelledby="korea-seasons-title">
      <header className="korea-seasons-heading">
        <p className="korea-eyebrow">{t("korea.seasons.eyebrow")}</p>
        <h2 id="korea-seasons-title">{t("korea.seasons.title")}</h2>
        <p>{t("korea.seasons.note")}</p>
      </header>

      <div className="korea-season-grid">
        {highlights.map(({ id, Icon, image }) => (
          <article
            className="korea-season-card"
            data-id={id}
            key={id}
            style={{ "--season-background": `url("${image}")` }}
          >
            <Icon className="korea-season-icon" aria-hidden="true" />
            <p className="korea-season-period">
              {t(`korea.seasons.items.${id}.period`)}
            </p>
            <h3>{t(`korea.seasons.items.${id}.name`)}</h3>
            <p className="korea-season-description">
              {t(`korea.seasons.items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default KoreaSeasons;
