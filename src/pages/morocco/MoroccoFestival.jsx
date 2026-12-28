import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import tbouridaImage from "../../assets/morocco/festivals/tbourida.webp";
import jemaaNightMarketImage from "../../assets/morocco/festivals/jemaa-night-market.webp";
import marrakechSquareImage from "../../assets/morocco/festivals/marrakech-square.webp";
import essaouiraMarketImage from "../../assets/morocco/festivals/essaouira-market.webp";
import marrakechStreetImage from "../../assets/morocco/festivals/marrakech-street.webp";
import MoroccoTermHighlight from "./MoroccoTermHighlight";

const festivals = [
  { id: "tbourida", image: tbouridaImage },
  { id: "jemaaElFnaa", image: jemaaNightMarketImage },
  { id: "marrakechArts", image: marrakechSquareImage },
  { id: "gnaoua", image: essaouiraMarketImage },
  { id: "fezSacredMusic", image: marrakechStreetImage },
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

function MoroccoFestival() {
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
      className="morocco-festivals"
      id="morocco-festivals"
      aria-labelledby="morocco-festivals-title"
    >
      <header className="morocco-section-heading morocco-festival-heading">
        <p className="morocco-section-label">{t("morocco.sections.festivals")}</p>
      </header>

      <div className="morocco-festival-media">
        <div
          className="morocco-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("morocco.navigation.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`morocco.festivals.items.${festival.id}.name`);

            return (
              <button
                className="morocco-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("morocco.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`morocco.festivals.items.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="morocco-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("morocco.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("morocco.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="morocco-festival-pagination"
          role="group"
          aria-label={t("morocco.navigation.festivalPagination")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("morocco.navigation.showFestival", {
                name: t(`morocco.festivals.items.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="morocco-festival-copy" aria-live="polite">
        <p className="morocco-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="morocco-festivals-title">
          {t(`morocco.festivals.items.${currentFestival.id}.name`)}
        </h2>
        <p className="morocco-festival-place">
          <MoroccoTermHighlight>
            {t(`morocco.festivals.items.${currentFestival.id}.place`)}
          </MoroccoTermHighlight>
        </p>
        <p className="morocco-festival-description">
          <MoroccoTermHighlight>
            {t(`morocco.festivals.items.${currentFestival.id}.description`)}
          </MoroccoTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default MoroccoFestival;
