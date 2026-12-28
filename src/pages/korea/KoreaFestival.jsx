import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import lotusLanternImage from "../../assets/korea/festivals/lotus-lantern.webp";
import gyeongjuLanternImage from "../../assets/korea/festivals/gyeongju-lantern.webp";
import cherryBlossomImage from "../../assets/korea/festivals/cherry-blossom.webp";
import fireworksImage from "../../assets/korea/festivals/fireworks.webp";
import palaceHanbokImage from "../../assets/korea/festivals/palace-hanbok.webp";
import KoreaTermHighlight from "./KoreaTermHighlight";
import "../../styles/korea/korea-festivals.css";

const festivals = [
  { id: "lotusLantern", image: lotusLanternImage },
  { id: "gyeongjuLantern", image: gyeongjuLanternImage },
  { id: "cherryBlossom", image: cherryBlossomImage },
  { id: "fireworks", image: fireworksImage },
  { id: "palaceHanbok", image: palaceHanbokImage },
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

function KoreaFestival() {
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
      className="korea-festivals"
      id="festivals"
      aria-labelledby="korea-festivals-title"
    >
      <header className="korea-festival-heading">
        <p className="korea-section-label">{t("korea.sections.festivals")}</p>
      </header>

      <div className="korea-festival-media">
        <div
          className="korea-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("common.koreaFestivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`korea.festivals.${festival.id}.name`);

            return (
              <button
                className="korea-festival-slide"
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
                    alt={t(`korea.festivals.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="korea-festival-controls">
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
          className="korea-festival-pagination"
          role="group"
          aria-label={t("common.koreaFestivalGallery")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("common.showFestival", {
                name: t(`korea.festivals.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="korea-festival-copy" aria-live="polite">
        <p className="korea-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="korea-festivals-title">
          {t(`korea.festivals.${currentFestival.id}.name`)}
        </h2>
        <p className="korea-festival-place">
          {t(`korea.festivals.${currentFestival.id}.place`)}
        </p>
        <p className="korea-festival-description">
          <KoreaTermHighlight>
            {t(`korea.festivals.${currentFestival.id}.description`)}
          </KoreaTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default KoreaFestival;
