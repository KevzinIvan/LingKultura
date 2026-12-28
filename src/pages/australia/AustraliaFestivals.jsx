import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import multiculturalFestivalImage from "../../assets/australia/festivals/national-multicultural-festival.webp";
import vividImage from "../../assets/australia/festivals/vivid-sydney.webp";
import newYearsImage from "../../assets/australia/festivals/sydney-new-years-eve.webp";
import anzacDayImage from "../../assets/australia/festivals/anzac-day.webp";
import melbourneCupImage from "../../assets/australia/festivals/melbourne-cup.webp";

const festivals = [
  { id: "nationalMulticulturalFestival", image: multiculturalFestivalImage },
  { id: "vividSydney", image: vividImage },
  { id: "newYearsEve", image: newYearsImage },
  { id: "anzacDay", image: anzacDayImage },
  { id: "melbourneCup", image: melbourneCupImage },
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

function AustraliaFestivals() {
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
      className="australia-festivals"
      id="australia-festivals"
      aria-labelledby="australia-festivals-title"
    >
      <header className="australia-festival-heading">
        <p className="australia-section-label">
          {t("australia.sections.festivals")}
        </p>
      </header>

      <div className="australia-festival-media">
        <div
          className="australia-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("australia.navigation.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`australia.festivals.${festival.id}.name`);

            return (
              <button
                className="australia-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("australia.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`australia.festivals.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="australia-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("australia.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("australia.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="australia-festival-pagination"
          role="group"
          aria-label={t("australia.navigation.festivalPagination")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("australia.navigation.showFestival", {
                name: t(`australia.festivals.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="australia-festival-copy" aria-live="polite">
        <p className="australia-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="australia-festivals-title">
          {t(`australia.festivals.${currentFestival.id}.name`)}
        </h2>
        <p className="australia-festival-place">
          {t(`australia.festivals.${currentFestival.id}.place`)}
        </p>
        <p className="australia-festival-description">
          {t(`australia.festivals.${currentFestival.id}.description`)}
        </p>
      </div>
    </section>
  );
}

export default AustraliaFestivals;
