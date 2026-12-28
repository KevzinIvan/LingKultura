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

function AmericaStoryCarousel({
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
      className={`america-story-section${
        galleryFirst ? " america-story-gallery-first" : ""
      }`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="america-story-layout">
        <div className="america-story-copy">
          <p className="america-section-label">{label}</p>
          <p className="america-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="america-story-type">{item.subtitle}</p>
          ) : null}
          <p className="america-story-description">{item.description}</p>
          {item.place ? (
            <p className="america-story-place">
              <FiMapPin aria-hidden="true" />
              <span>{item.place}</span>
            </p>
          ) : null}
          {item.detail ? (
            <div className="america-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="america-story-recipe-label">
                  {t("common.atAGlance")}
                </p>
                <p className="america-story-recipe-text">{item.detail}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="america-story-gallery">
          <div
            className="america-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel}
          >
            {items.map((entry, index) => (
              <div
                className="america-gallery-slide"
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
          <div className="america-story-controls">
            <button
              className="america-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="america-gallery-button"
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

export default AmericaStoryCarousel;
