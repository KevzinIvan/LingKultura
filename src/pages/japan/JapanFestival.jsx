import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import aomoriImage from "../../assets/Japan/Festival/AomoriNebutaMatsuri.webp";
import gionImage from "../../assets/Japan/Festival/GionMatsuri.webp";
import sanjaImage from "../../assets/Japan/Festival/SanjaMatsuri.webp";
import tenjinImage from "../../assets/Japan/Festival/TenjinMatsuri.webp";
import sumoImage from "../../assets/Japan/Festival/sumo.webp";
import JapanTermHighlight from "./JapanTermHighlight";
import "../../styles/japan/Japan-festivals.css";

const festivals = [
  { id: "aomoriNebuta", src: aomoriImage },
  { id: "gionMatsuri", src: gionImage },
  { id: "sanjaMatsuri", src: sanjaImage },
  { id: "tenjinMatsuri", src: tenjinImage },
  { id: "sumo", src: sumoImage },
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

function JapanFestival() {
  const [activeFestival, setActiveFestival] = useState(0);
  const carouselRef = useRef(null);
  const { t } = useTranslation();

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

  const currentFestival = festivals[activeFestival];

  return (
    <section className="japan-festivals" aria-labelledby="japan-festivals-title">
      <header className="japan-festival-heading">
        <p className="angka">{t("japan.sections.festivals")}</p>
      </header>

      <div className="japan-festival-media">
        <div
          className="japan-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("common.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`japan.festivals.${festival.id}.name`);

            return (
              <button
                className="japan-festival-slide"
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
                    src={festival.src}
                    alt={t(`japan.festivals.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="japan-festival-controls">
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
          className="japan-festival-pagination"
          role="group"
          aria-label={t("common.festivalGallery")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("common.showFestival", {
                name: t(`japan.festivals.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="japan-festival-copy" aria-live="polite">
        <p className="japan-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="japan-festivals-title">
          {t(`japan.festivals.${currentFestival.id}.name`)}
        </h2>
        <p className="japan-festival-place">
          {t(`japan.festivals.${currentFestival.id}.place`)}
        </p>
        <p className="japan-festival-description">
          <JapanTermHighlight>
            {t(`japan.festivals.${currentFestival.id}.description`)}
          </JapanTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default JapanFestival;
