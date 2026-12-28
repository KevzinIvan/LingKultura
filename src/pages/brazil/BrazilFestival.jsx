import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import carnavalImage from "../../assets/brazil/festivals/carnaval-recife.webp";
import festaJuninaImage from "../../assets/brazil/festivals/festa-junina.webp";
import reveillonImage from "../../assets/brazil/festivals/reveillon-rio.webp";
import carnavalSaoPauloImage from "../../assets/brazil/festivals/carnaval-sao-paulo.webp";
import independenceDayImage from "../../assets/brazil/festivals/independence-day.webp";
import BrazilTermHighlight from "./BrazilTermHighlight";

const festivals = [
  { id: "carnaval", image: carnavalImage },
  { id: "festaJunina", image: festaJuninaImage },
  { id: "reveillon", image: reveillonImage },
  { id: "carnavalSaoPaulo", image: carnavalSaoPauloImage },
  { id: "independenceDay", image: independenceDayImage },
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

function BrazilFestival() {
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
      className="brazil-festivals"
      id="brazil-festivals"
      aria-labelledby="brazil-festivals-title"
    >
      <header className="brazil-section-heading brazil-festival-heading">
        <p className="brazil-section-label">{t("brazil.sections.festivals")}</p>
      </header>

      <div className="brazil-festival-media">
        <div
          className="brazil-festival-track"
          ref={carouselRef}
          role="region"
          aria-label={t("brazil.navigation.festivalGallery")}
        >
          {festivals.map((festival, index) => {
            const position = getSlidePosition(index, activeFestival);
            const name = t(`brazil.festivals.items.${festival.id}.name`);

            return (
              <button
                className="brazil-festival-slide"
                data-position={position}
                key={festival.id}
                type="button"
                aria-label={t("brazil.navigation.showFestival", { name })}
                aria-pressed={position === 0}
                aria-hidden={Math.abs(position) > 1}
                tabIndex={Math.abs(position) > 1 ? -1 : undefined}
                onClick={() => setActiveFestival(index)}
              >
                {Math.abs(position) <= 1 ? (
                  <img
                    src={festival.image}
                    alt={t(`brazil.festivals.items.${festival.id}.alt`)}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="brazil-festival-controls">
          <button
            type="button"
            onClick={() => showFestival(-1)}
            aria-label={t("brazil.navigation.previousFestival")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => showFestival(1)}
            aria-label={t("brazil.navigation.nextFestival")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className="brazil-festival-pagination"
          role="group"
          aria-label={t("brazil.navigation.festivalPagination")}
        >
          {festivals.map((festival, index) => (
            <button
              key={festival.id}
              type="button"
              aria-label={t("brazil.navigation.showFestival", {
                name: t(`brazil.festivals.items.${festival.id}.name`),
              })}
              aria-pressed={index === activeFestival}
              onClick={() => setActiveFestival(index)}
            />
          ))}
        </div>
      </div>

      <div className="brazil-festival-copy" aria-live="polite">
        <p className="brazil-festival-count">
          {String(activeFestival + 1).padStart(2, "0")} /{" "}
          {String(festivals.length).padStart(2, "0")}
        </p>
        <h2 id="brazil-festivals-title">
          {t(`brazil.festivals.items.${currentFestival.id}.name`)}
        </h2>
        <p className="brazil-festival-place">
          <BrazilTermHighlight>
            {t(`brazil.festivals.items.${currentFestival.id}.place`)}
          </BrazilTermHighlight>
        </p>
        <p className="brazil-festival-description">
          <BrazilTermHighlight>
            {t(`brazil.festivals.items.${currentFestival.id}.description`)}
          </BrazilTermHighlight>
        </p>
      </div>
    </section>
  );
}

export default BrazilFestival;
