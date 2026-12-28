import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { FiBookOpen, FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import ChinaTermHighlight from "./ChinaTermHighlight";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import "../../styles/china/china-carousel.css";

function ChinaStoryCarousel({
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
      className={`china-story-section${galleryFirst ? " china-story-gallery-first" : ""}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="china-story-layout">
        <div className="china-story-copy">
          <p className="china-section-label">{label}</p>
          <p className="china-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="china-story-type">
              <ChinaTermHighlight>{item.subtitle}</ChinaTermHighlight>
            </p>
          ) : null}
          <p className="china-story-description">
            <ChinaTermHighlight>{item.description}</ChinaTermHighlight>
          </p>
          {item.place ? (
            <p className="china-story-place">
              <FiMapPin aria-hidden="true" />
              <span>{item.place}</span>
            </p>
          ) : null}
          {item.detail ? (
            <div className="china-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="china-story-recipe-label">
                  {t("common.atAGlance")}
                </p>
                <p className="china-story-recipe-text">
                  <ChinaTermHighlight>{item.detail}</ChinaTermHighlight>
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="china-story-gallery">
          <div
            className="china-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel || `${label} gallery`}
          >
            {items.map((entry, index) => (
              <div
                className="china-gallery-slide"
                key={entry.id || entry.name}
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
          <div className="china-story-controls">
            <button
              className="china-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel || `Previous ${label.toLowerCase()}`}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="china-gallery-button"
              type="button"
              onClick={() => showItem(1)}
              aria-label={nextLabel || `Next ${label.toLowerCase()}`}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChinaStoryCarousel;
