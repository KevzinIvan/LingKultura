import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import dangoImage from "../../assets/Japan/Cuisine/dango.webp";
import gyudonImage from "../../assets/Japan/Cuisine/gyudon.webp";
import ramenImage from "../../assets/Japan/Cuisine/ramen.webp";
import sobaImage from "../../assets/Japan/Cuisine/soba.webp";
import sushiImage from "../../assets/Japan/Cuisine/sushi.webp";
import JapanTermHighlight from "./JapanTermHighlight";
import "../../styles/japan/Japan-carousel.css";
import "../../styles/japan/Japan-cuisine.css";

const cuisine = [
  { id: "sushi", src: sushiImage },
  { id: "ramen", src: ramenImage },
  { id: "soba", src: sobaImage },
  { id: "gyudon", src: gyudonImage },
  { id: "dango", src: dangoImage },
];

function JapanCuisine() {
  const [activeCuisine, setActiveCuisine] = useState(0);
  const trackRef = useRef(null);
  const { t } = useTranslation();

  useCarouselScrollSync(trackRef, setActiveCuisine);

  useAutoAdvanceCarousel({
    carouselRef: trackRef,
    itemCount: cuisine.length,
    activeIndex: activeCuisine,
    setActiveIndex: setActiveCuisine,
    advanceTrack: true,
  });

  const showCuisine = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex =
      (activeCuisine + direction + cuisine.length) % cuisine.length;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: "smooth",
    });
  };

  const currentCuisine = cuisine[activeCuisine];

  return (
    <section className="japan-cuisine" aria-labelledby="japan-cuisine-title">
      <div className="japan-cuisine-gallery">
        <div
          className="japan-gallery-track"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label={t("common.cuisineGallery")}
        >
          {cuisine.map((dish, index) => (
            <div
              className="japan-gallery-slide"
              key={dish.id}
              aria-hidden={index !== activeCuisine}
            >
              <img
                src={dish.src}
                alt={t(`japan.cuisine.${dish.id}.alt`)}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>

        <div className="japan-cuisine-controls">
          <button
            className="japan-gallery-button japan-gallery-button-prev"
            type="button"
            onClick={() => showCuisine(-1)}
            aria-label={t("common.previousCuisine")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            className="japan-gallery-button japan-gallery-button-next"
            type="button"
            onClick={() => showCuisine(1)}
            aria-label={t("common.nextCuisine")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="japan-cuisine-copy">
        <p className="angka">{t("japan.sections.cuisine")}</p>
        <p className="japan-cuisine-count">
          {String(activeCuisine + 1).padStart(2, "0")} /{" "}
          {String(cuisine.length).padStart(2, "0")}
        </p>
        <h2 id="japan-cuisine-title">
          {t(`japan.cuisine.${currentCuisine.id}.name`)}
        </h2>
        <p className="japan-cuisine-type">
          <JapanTermHighlight>
            {t(`japan.cuisine.${currentCuisine.id}.type`)}
          </JapanTermHighlight>
        </p>
        <p className="japan-cuisine-description">
          <JapanTermHighlight>
            {t(`japan.cuisine.${currentCuisine.id}.description`)}
          </JapanTermHighlight>
        </p>
        <div className="japan-cuisine-recipe">
          <FiBookOpen aria-hidden="true" />
          <div>
            <p className="japan-cuisine-recipe-label">
              {t("common.shortRecipe")}
            </p>
            <p className="japan-cuisine-recipe-text">
              <JapanTermHighlight>
                {t(`japan.cuisine.${currentCuisine.id}.recipe`)}
              </JapanTermHighlight>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JapanCuisine;
