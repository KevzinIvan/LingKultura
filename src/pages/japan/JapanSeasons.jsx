import { useTranslation } from "react-i18next";
import { FaRegSnowflake } from "react-icons/fa";
import { FiSun, FiSunrise } from "react-icons/fi";
import { TbLeafMaple } from "react-icons/tb";
import autumnImage from "../../assets/Japan/season/autumn.webp";
import springImage from "../../assets/Japan/season/spring.webp";
import summerImage from "../../assets/Japan/season/summer.webp";
import winterImage from "../../assets/Japan/season/winter.webp";
import JapanTermHighlight from "./JapanTermHighlight";
import "../../styles/japan/Japan-seasons.css";

const seasons = [
  { id: "spring", Icon: FiSun, image: springImage },
  { id: "summer", Icon: FiSunrise, image: summerImage },
  { id: "autumn", Icon: TbLeafMaple, image: autumnImage },
  { id: "winter", Icon: FaRegSnowflake, image: winterImage },
];

function JapanSeasons() {
  const { t } = useTranslation();

  return (
    <section className="japan-seasons" aria-labelledby="japan-seasons-title">
      <header className="japan-seasons-heading">
        <p className="angka">{t("japan.seasons.eyebrow")}</p>
        <h2 id="japan-seasons-title">{t("japan.seasons.title")}</h2>
        <p>{t("japan.seasons.note")}</p>
      </header>

      <div className="japan-season-grid">
        {seasons.map(({ id, Icon, image }) => (
          <article
            className="japan-season-card"
            key={id}
            style={{ "--season-background": `url("${image}")` }}
          >
            <Icon className="japan-season-icon" aria-hidden="true" />
            <p className="japan-season-period">
              {t(`japan.seasons.items.${id}.period`)}
            </p>
            <h3>{t(`japan.seasons.items.${id}.name`)}</h3>
            <p className="japan-season-description">
              <JapanTermHighlight>
                {t(`japan.seasons.items.${id}.description`)}
              </JapanTermHighlight>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default JapanSeasons;
