import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import BrazilTermHighlight from "./BrazilTermHighlight";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";

function BrazilStoryCarousel({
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
      className={`brazil-story-section${
        galleryFirst ? " brazil-story-gallery-first" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="brazil-story-layout">
        <div className="brazil-story-copy">
          <p className="brazil-section-label">{label}</p>
          <p className="brazil-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="brazil-story-type">
              <BrazilTermHighlight>{item.subtitle}</BrazilTermHighlight>
            </p>
          ) : null}
          <p className="brazil-story-description">
            <BrazilTermHighlight>{item.description}</BrazilTermHighlight>
          </p>
          {item.place ? (
            <p className="brazil-story-place">
              <FiMapPin aria-hidden="true" />
              <span>
                <BrazilTermHighlight>{item.place}</BrazilTermHighlight>
              </span>
            </p>
          ) : null}
          {item.recipe ? (
            <div className="brazil-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="brazil-story-recipe-label">
                  {t("common.shortRecipe")}
                </p>
                <p className="brazil-story-recipe-text">
                  <BrazilTermHighlight>{item.recipe}</BrazilTermHighlight>
                </p>
              </div>
            </div>
          ) : null}
          {item.detail ? (
            <div className="brazil-story-note">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="brazil-story-note-label">
                  {t("common.atAGlance")}
                </p>
                <p>{item.detail}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="brazil-story-gallery">
          <div
            className="brazil-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel}
          >
            {items.map((entry, index) => (
              <div
                className="brazil-gallery-slide"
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
          <div className="brazil-story-controls">
            <button
              className="brazil-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="brazil-gallery-button"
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

export default BrazilStoryCarousel;
