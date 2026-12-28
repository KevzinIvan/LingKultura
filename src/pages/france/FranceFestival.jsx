import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import bastilleImage from "../../assets/france/festivals/bastille-day.webp";
import beaujolaisImage from "../../assets/france/festivals/beaujolais-nouveau.webp";
import cannesImage from "../../assets/france/festivals/cannes-film-festival.webp";
import musicImage from "../../assets/france/festivals/fete-de-la-musique.webp";
import niceImage from "../../assets/france/festivals/nice-carnival.webp";
import FranceTermHighlight from "./FranceTermHighlight";

const festivals = [
  { id: "bastilleDay", image: bastilleImage },
  { id: "niceCarnival", image: niceImage },
  { id: "cannesFilmFestival", image: cannesImage },
  { id: "feteDeLaMusique", image: musicImage },
  { id: "beaujolaisNouveau", image: beaujolaisImage },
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

function FranceFestival() {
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
      className="france-festivals"
      id="france-festivals"
      aria-labelledby="france-festivals-title"
    >
      <header className="france-section-heading france-festival-heading">
        <p className="france-section-label">{t("france.sections.festivals")}</p>
      </header>

      <div className="france-festival-media">
        <div
          className="france-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("france.navigation.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`france.festivals.items.${festival.id}.name`);

            return (
              <button
                className="france-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("france.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`france.festivals.items.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="france-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("france.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("france.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="france-festival-pagination"
          role="group"
          aria-label={t("france.navigation.festivalPagination")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("france.navigation.showFestival", {
                name: t(`france.festivals.items.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="france-festival-copy" aria-live="polite">
        <p className="france-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="france-festivals-title">
          {t(`france.festivals.items.${currentFestival.id}.name`)}
        </h2>
        <p className="france-festival-place">
          <FranceTermHighlight>
            {t(`france.festivals.items.${currentFestival.id}.place`)}
          </FranceTermHighlight>
        </p>
        <p className="france-festival-description">
          <FranceTermHighlight>
            {t(`france.festivals.items.${currentFestival.id}.description`)}
          </FranceTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default FranceFestival;
