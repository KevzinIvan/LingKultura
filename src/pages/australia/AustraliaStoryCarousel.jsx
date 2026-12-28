import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";

function AustraliaStoryCarousel({
  id,
  label,
  detailLabel,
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
      className={`australia-story-section${
        galleryFirst ? " australia-story-gallery-first" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="australia-story-layout">
        <div className="australia-story-copy">
          <p className="australia-section-label">{label}</p>
          <p className="australia-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="australia-story-type">{item.subtitle}</p>
          ) : null}
          <p className="australia-story-description">{item.description}</p>
          {item.place ? (
            <p className="australia-story-place">
              <FiMapPin aria-hidden="true" />
              <span>{item.place}</span>
            </p>
          ) : null}
          {item.detail ? (
            <div className="australia-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="australia-story-recipe-label">
                  {detailLabel || t("common.atAGlance")}
                </p>
                <p className="australia-story-recipe-text">{item.detail}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="australia-story-gallery">
          <div
            className="australia-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel}
          >
            {items.map((entry, index) => (
              <div
                className="australia-gallery-slide"
                key={entry.id}
                aria-hidden={index !== activeIndex}
              >
                <img
                  src={entry.image}
                  alt={entry.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          <div className="australia-story-controls">
            <button
              className="australia-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="australia-gallery-button"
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

export default AustraliaStoryCarousel;
