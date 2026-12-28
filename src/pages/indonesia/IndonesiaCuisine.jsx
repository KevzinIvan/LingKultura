import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import nasiGorengImage from "../../assets/indonesia/cuisine/food-nasi-goreng.webp";
import sateImage from "../../assets/indonesia/cuisine/food-sate.webp";
import sotoImage from "../../assets/indonesia/cuisine/food-soto.webp";
import baksoImage from "../../assets/indonesia/cuisine/bakso.webp";
import rendangImage from "../../assets/indonesia/cuisine/food-rendang.webp";
import "../../styles/indonesia/indonesia-story.css";
import "../../styles/indonesia/indonesia-carousel.css";
import "../../styles/indonesia/indonesia-cuisine.css";

const dishes = [
  { id: "nasiGoreng", image: nasiGorengImage },
  { id: "sate", image: sateImage },
  { id: "sotoAyam", image: sotoImage },
  { id: "bakso", image: baksoImage },
  { id: "rendang", image: rendangImage },
];

function IndonesiaCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const trackRef = useRef(null);
  const { t } = useTranslation();

  useCarouselScrollSync(trackRef, setActiveDish);

  useAutoAdvanceCarousel({
    carouselRef: trackRef,
    itemCount: dishes.length,
    activeIndex: activeDish,
    setActiveIndex: setActiveDish,
    advanceTrack: true,
  });

  const showDish = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex = (activeDish + direction + dishes.length) % dishes.length;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: "smooth",
    });
  };

  const currentDish = dishes[activeDish];

  return (
    <section
      className="indonesia-story indonesia-cuisine"
      id="indonesia-cuisine"
      aria-labelledby="indonesia-cuisine-title"
    >
      <div className="indonesia-story-gallery">
        <div
          className="indonesia-gallery-track"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label={t("indonesia.navigation.cuisineGallery")}
        >
          {dishes.map((dish, index) => (
            <div
              className="indonesia-gallery-slide"
              key={dish.id}
              aria-hidden={index !== activeDish}
            >
              <img
                src={dish.image}
                alt={t(`indonesia.cuisine.${dish.id}.alt`)}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
          ))}
        </div>

        <div className="indonesia-gallery-controls">
          <button
            className="indonesia-gallery-button indonesia-gallery-button-prev"
            type="button"
            onClick={() => showDish(-1)}
            aria-label={t("indonesia.navigation.previousCuisine")}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            className="indonesia-gallery-button indonesia-gallery-button-next"
            type="button"
            onClick={() => showDish(1)}
            aria-label={t("indonesia.navigation.nextCuisine")}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="indonesia-story-copy">
        <p className="indonesia-kicker">{t("indonesia.sections.cuisine")}</p>
        <p className="indonesia-story-count">
          {String(activeDish + 1).padStart(2, "0")} /{" "}
          {String(dishes.length).padStart(2, "0")}
        </p>
        <h2 id="indonesia-cuisine-title">
          {t(`indonesia.cuisine.${currentDish.id}.name`)}
        </h2>
        <p className="indonesia-cuisine-type">
          {t(`indonesia.cuisine.${currentDish.id}.type`)}
        </p>
        <p className="indonesia-story-description">
          {t(`indonesia.cuisine.${currentDish.id}.description`)}
        </p>
        <div className="indonesia-cuisine-recipe">
          <FiBookOpen aria-hidden="true" />
          <div>
            <p className="indonesia-cuisine-recipe-label">
              {t("indonesia.navigation.shortRecipe")}
            </p>
            <p className="indonesia-cuisine-recipe-text">
              {t(`indonesia.cuisine.${currentDish.id}.recipe`)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IndonesiaCuisine;
