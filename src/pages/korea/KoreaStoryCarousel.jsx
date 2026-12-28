import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { FiBookOpen, FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import KoreaTermHighlight from "./KoreaTermHighlight";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import "../../styles/korea/Korea-carousel.css";

function KoreaStoryCarousel({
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
      className={`korea-story-section${galleryFirst ? " korea-story-gallery-first" : ""}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="korea-story-layout">
        <div className="korea-story-copy">
          <p className="korea-section-label">{label}</p>
          <p className="korea-story-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <h2 id={`${id}-title`}>{item.name}</h2>
          {item.subtitle ? (
            <p className="korea-story-type">
              <KoreaTermHighlight>{item.subtitle}</KoreaTermHighlight>
            </p>
          ) : null}
          <p className="korea-story-description">
            <KoreaTermHighlight>{item.description}</KoreaTermHighlight>
          </p>
          {item.place ? (
            <p className="korea-story-place">
              <FiMapPin aria-hidden="true" />
              <span>{item.place}</span>
            </p>
          ) : null}
          {item.detail ? (
            <div className="korea-story-recipe">
              <FiBookOpen aria-hidden="true" />
              <div>
                <p className="korea-story-recipe-label">
                  {t("common.atAGlance")}
                </p>
                <p className="korea-story-recipe-text">
                  <KoreaTermHighlight>{item.detail}</KoreaTermHighlight>
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="korea-story-gallery">
          <div
            className="korea-gallery-track"
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={galleryLabel || `${label} gallery`}
          >
            {items.map((entry, index) => (
              <div
                className="korea-gallery-slide"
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
          <div className="korea-story-controls">
            <button
              className="korea-gallery-button"
              type="button"
              onClick={() => showItem(-1)}
              aria-label={prevLabel || `Previous ${label.toLowerCase()}`}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="korea-gallery-button"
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

export default KoreaStoryCarousel;
