import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import mardiGrasImage from "../../assets/america/festivals/mardi-gras.webp";
import fourthOfJulyImage from "../../assets/america/festivals/fourth-of-july.webp";
import thanksgivingImage from "../../assets/america/festivals/thanksgiving-parade.webp";
import burningManImage from "../../assets/america/festivals/burning-man.webp";
import coachellaImage from "../../assets/america/festivals/coachella.webp";

const festivals = [
  { id: "mardiGras", image: mardiGrasImage },
  { id: "fourthOfJuly", image: fourthOfJulyImage },
  { id: "thanksgivingParade", image: thanksgivingImage },
  { id: "burningMan", image: burningManImage },
  { id: "coachella", image: coachellaImage },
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

function AmericaFestivals() {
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
      className="america-festivals"
      id="america-festivals"
      aria-labelledby="america-festivals-title"
    >
      <header className="america-festival-heading">
        <p className="america-section-label">{t("america.sections.festivals")}</p>
      </header>

      <div className="america-festival-media">
        <div
          className="america-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("america.navigation.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`america.festivals.${festival.id}.name`);

            return (
              <button
                className="america-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("america.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`america.festivals.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="america-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("america.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("america.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="america-festival-pagination"
          role="group"
          aria-label={t("america.navigation.festivalPagination")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("america.navigation.showFestival", {
                name: t(`america.festivals.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="america-festival-copy" aria-live="polite">
        <p className="america-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="america-festivals-title">
          {t(`america.festivals.${currentFestival.id}.name`)}
        </h2>
        <p className="america-festival-place">
          {t(`america.festivals.${currentFestival.id}.place`)}
        </p>
        <p className="america-festival-description">
          {t(`america.festivals.${currentFestival.id}.description`)}
        </p>
      </div>
    </section>
  );
}

export default AmericaFestivals;
