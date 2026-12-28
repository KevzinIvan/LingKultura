import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import dragonBoatImage from "../../assets/china/festivals/dragon-boat.webp";
import harbinNightImage from "../../assets/china/festivals/temple-fair-night.webp";
import lanternFestivalImage from "../../assets/china/festivals/lantern-festival.webp";
import lunarNewYearImage from "../../assets/china/festivals/chinesenewyear.webp";
import lunarParadeImage from "../../assets/china/festivals/lunar-new-year-parade.webp";
import ChinaTermHighlight from "./ChinaTermHighlight";
import "../../styles/china/china-festivals.css";

const festivals = [
  { id: "lunarNewYear", image: lunarNewYearImage },
  { id: "dragonBoat", image: dragonBoatImage },
  { id: "lanternFestival", image: lanternFestivalImage },
  { id: "lunarParade", image: lunarParadeImage },
  { id: "templeFair", image: harbinNightImage },
];

function getSlidePosition(index, activeIndex) {
  let position = index - activeIndex;

  if (position > festivals.length / 2) {
    position -= festivals.length;
  } else if (position < -festivals.length / 2) {
    position += festivals.length;
  }

  return position;
}

function ChinaFestival() {
  const [activeFestival, setActiveFestival] = useState(0);
  const carouselRef = useRef(null);
  const { t } = useTranslation();
  const currentFestival = festivals[activeFestival];

  useAutoAdvanceCarousel({
    carouselRef,
    itemCount: festivals.length,
    activeIndex: activeFestival,
    setActiveIndex: setActiveFestival,
  });

  const showFestival = (direction) => {
    setActiveFestival(
      (current) => (current + direction + festivals.length) % festivals.length,
    );
  };

  return (
    <section
      className="china-festivals"
      id="festivals"
      aria-labelledby="china-festivals-title"
    >
      <header className="china-festival-heading">
        <p className="china-section-label">{t("china.sections.festivals")}</p>
      </header>

      <div className="china-festival-media">
        <div
          className="china-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("common.chinaFestivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`china.festivals.${festival.id}.name`);

            return (
              <button
                className="china-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("common.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`china.festivals.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="china-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("common.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("common.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="china-festival-pagination"
          role="group"
          aria-label={t("common.chinaFestivalGallery")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("common.showFestival", {
                name: t(`china.festivals.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="china-festival-copy" aria-live="polite">
        <p className="china-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="china-festivals-title">
          {t(`china.festivals.${currentFestival.id}.name`)}
        </h2>
        <p className="china-festival-place">
          {t(`china.festivals.${currentFestival.id}.place`)}
        </p>
        <p className="china-festival-description">
          <ChinaTermHighlight>
            {t(`china.festivals.${currentFestival.id}.description`)}
          </ChinaTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default ChinaFestival;
