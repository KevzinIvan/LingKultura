import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import baliProcessionImage from "../../assets/Indonesia/Festival/tradition-bali-procession.webp";
import hudoqImage from "../../assets/Indonesia/Festival/tradition-hudoq.webp";
import barongImage from "../../assets/Indonesia/Festival/tradition-barong.webp";
import kecakImage from "../../assets/Indonesia/Festival/kecak.webp";
import balineseDanceImage from "../../assets/Indonesia/Festival/balinese-dance.webp";
import "../../styles/indonesia/Indonesia-festivals.css";

const traditions = [
  { id: "baliProcession", image: baliProcessionImage },
  { id: "hudoq", image: hudoqImage },
  { id: "barong", image: barongImage },
  { id: "kecak", image: kecakImage },
  { id: "balineseDance", image: balineseDanceImage },
];

function getSlidePosition(index, activeIndex) {
  let position = index - activeIndex;

  if (position > traditions.length / 2) {
    position -= traditions.length;
  } else if (position < -traditions.length / 2) {
    position += traditions.length;
  }

  return position;
}

function IndonesiaFestivals() {
  const [activeTradition, setActiveTradition] = useState(0);
  const carouselRef = useRef(null);
  const { t } = useTranslation();

  useAutoAdvanceCarousel({
    carouselRef,
    itemCount: traditions.length,
    activeIndex: activeTradition,
    setActiveIndex: setActiveTradition,
  });

  const showTradition = (direction) => {
    setActiveTradition(
      (current) =>
        (current + direction + traditions.length) % traditions.length,
    );
  };

  const currentTradition = traditions[activeTradition];

  return (
    <section
      className="indonesia-festivals"
      id="indonesia-festivals"
      aria-labelledby="indonesia-festivals-title"
    >
      <header className="indonesia-festival-heading">
        <p className="indonesia-kicker">
          {t("indonesia.sections.festivals")}
        </p>
      </header>

      <div className="indonesia-festival-media">
        <div
          className="indonesia-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("indonesia.navigation.festivalGallery")}
        >
          {traditions.map((tradition, index) => {
            const position = getSlidePosition(index, activeTradition);
            const name = t(`indonesia.festivals.${tradition.id}.name`);

            return (
              <button
                className="indonesia-festival-slide"
                data-position={position}
                key={tradition.id}
                type="button"
                aria-label={t("indonesia.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveTradition(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={tradition.image}
                    alt={t(`indonesia.festivals.${tradition.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="indonesia-festival-controls">
          <button
            type="button"
            onClick={() => showTradition(-1)}
            aria-label={t("indonesia.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showTradition(1)}
            aria-label={t("indonesia.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="indonesia-festival-pagination"
          role="group"
          aria-label={t("indonesia.navigation.festivalGallery")}
        >
          {traditions.map((tradition, index) => (
            <button
              key={tradition.id}
              type="button"
              aria-label={t("indonesia.navigation.showFestival", {
                name: t(`indonesia.festivals.${tradition.id}.name`),
              })}
              aria-pressed={index === activeTradition}
              onClick={() => setActiveTradition(index)}
            />
          ))}
        </div>
      </div>

      <div className="indonesia-festival-copy" aria-live="polite">
        <p className="indonesia-story-count">
          {String(activeTradition + 1).padStart(2, "0")} /{" "}
          {String(traditions.length).padStart(2, "0")}
        </p>
        <h2 id="indonesia-festivals-title">
          {t(`indonesia.festivals.${currentTradition.id}.name`)}
        </h2>
        <p className="indonesia-story-place">
          {t(`indonesia.festivals.${currentTradition.id}.place`)}
        </p>
        <p className="indonesia-story-description">
          {t(`indonesia.festivals.${currentTradition.id}.description`)}
        </p>
      </div>
    </section>
  );
}

export default IndonesiaFestivals;
