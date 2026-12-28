import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import FranceTermHighlight from "./FranceTermHighlight";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";

function FranceStoryCarousel({
  id,
  label,
  galleryLabel,
  prevLabel,
  nextLabel,
  items,
  activeIndex,
  setActiveIndex,
  galleryFirst = false,
}) {
  const trackRef = useRef(null);
  const { t } = useTranslation();
  const item = items[activeIndex];

  useCarouselScrollSync(trackRef, setActiveIndex);

  useAutoAdvanceCarousel({
    carouselRef: trackRef,
    itemCount: items.length,
    activeIndex,
    setActiveIndex,
    advanceTrack: true,
  });

  const showItem = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex = (activeIndex + direction + items.length) % items.length;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`france-story-section${
        galleryFirst ? " france-story-gallery-first" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="france-story-layout">
        <div className="france-story-copy">
          <p className="france-section-label">{label}</p>
          <p className="france-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="france-story-type">
              <FranceTermHighlight>{item.subtitle}</FranceTermHighlight>
            </p>
          ) : null}
          <p className="france-story-description">
            <FranceTermHighlight>{item.description}</FranceTermHighlight>
          </p>
          {item.place ? (
            <p className="france-story-place">
              <FiMapPin aria-hidden="true" />
              <span>
                <FranceTermHighlight>{item.place}</FranceTermHighlight>
              </span>
            </p>
          ) : null}
          {item.recipe ? (
            <div className="france-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="france-story-recipe-label">
                  {t("common.shortRecipe")}
                </p>
                <p className="france-story-recipe-text">
                  <FranceTermHighlight>{item.recipe}</FranceTermHighlight>
                </p>
              </div>
            </div>
          ) : null}
          {item.detail ? (
            <div className="france-story-note">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="france-story-note-label">
                  {t("common.atAGlance")}
                </p>
                <p>{item.detail}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="france-story-gallery">
          <div
            className="france-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel}
          >
            {items.map((entry, index) => (
              <div
                className="france-gallery-slide"
                key={entry.id}
                aria-hidden={index !== activeIndex}
              >
                <img
                  src={entry.image}
                  alt={entry.alt}
                  loading={index === activeIndex ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            ))}
          </div>
          <div className="france-story-controls">
            <button
              className="france-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="france-gallery-button"
              type="button"
              onClick={() => showItem(1)}
              aria-label={nextLabel}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FranceStoryCarousel;
