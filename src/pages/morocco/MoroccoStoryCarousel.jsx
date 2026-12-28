import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import MoroccoTermHighlight from "./MoroccoTermHighlight";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";

function MoroccoStoryCarousel({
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
      className={`morocco-story-section${
        galleryFirst ? " morocco-story-gallery-first" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="morocco-story-layout">
        <div className="morocco-story-copy">
          <p className="morocco-section-label">{label}</p>
          <p className="morocco-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="morocco-story-type">
              <MoroccoTermHighlight>{item.subtitle}</MoroccoTermHighlight>
            </p>
          ) : null}
          <p className="morocco-story-description">
            <MoroccoTermHighlight>{item.description}</MoroccoTermHighlight>
          </p>
          {item.place ? (
            <p className="morocco-story-place">
              <FiMapPin aria-hidden="true" />
              <span>
                <MoroccoTermHighlight>{item.place}</MoroccoTermHighlight>
              </span>
            </p>
          ) : null}
          {item.recipe ? (
            <div className="morocco-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="morocco-story-recipe-label">
                  {t("common.shortRecipe")}
                </p>
                <p className="morocco-story-recipe-text">
                  <MoroccoTermHighlight>{item.recipe}</MoroccoTermHighlight>
                </p>
              </div>
            </div>
          ) : null}
          {item.detail ? (
            <div className="morocco-story-note">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="morocco-story-note-label">
                  {t("common.atAGlance")}
                </p>
                <p>{item.detail}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="morocco-story-gallery">
          <div
            className="morocco-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel}
          >
            {items.map((entry, index) => (
              <div
                className="morocco-gallery-slide"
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
          <div className="morocco-story-controls">
            <button
              className="morocco-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="morocco-gallery-button"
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

export default MoroccoStoryCarousel;
