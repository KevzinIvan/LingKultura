import { useTranslation } from "react-i18next";
import { FaLandmark } from "react-icons/fa";
import { FiCoffee, FiFeather, FiSun } from "react-icons/fi";
import teaCultureImage from "../../assets/china/highlights/tea-culture.webp";
import imperialDynastiesImage from "../../assets/china/highlights/imperial-dynasties.webp";
import calligraphyInkImage from "../../assets/china/highlights/calligraphy-ink.webp";
import lanternFolkArtsImage from "../../assets/china/highlights/lantern-folk-arts.webp";
import "../../styles/china/China-seasons.css";

const highlights = [
  { id: "tea", Icon: FiCoffee, image: teaCultureImage },
  { id: "dynasties", Icon: FaLandmark, image: imperialDynastiesImage },
  { id: "calligraphy", Icon: FiFeather, image: calligraphyInkImage },
  { id: "folkArts", Icon: FiSun, image: lanternFolkArtsImage },
];

function ChinaSeasons() {
  const { t } = useTranslation();

  return (
    <section className="china-seasons" aria-labelledby="china-seasons-title">
      <header className="china-seasons-heading">
        <p className="china-eyebrow">{t("china.seasons.eyebrow")}</p>
        <h2 id="china-seasons-title">{t("china.seasons.title")}</h2>
        <p>{t("china.seasons.note")}</p>
      </header>

      <div className="china-season-grid">
        {highlights.map(({ id, Icon, image }) => (
          <article className="china-season-card" key={id}>
            <img
              className="china-season-background"
              src={image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <Icon className="china-season-icon" aria-hidden="true" />
            <p className="china-season-period">
              {t(`china.seasons.items.${id}.period`)}
            </p>
            <h3>{t(`china.seasons.items.${id}.name`)}</h3>
            <p className="china-season-description">
              {t(`china.seasons.items.${id}.description`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ChinaSeasons;
