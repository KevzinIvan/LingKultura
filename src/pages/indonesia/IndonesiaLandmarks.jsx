import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import { FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import borobudurImage from "../../assets/indonesia/landmarks/landmark-borobudur.webp";
import prambananImage from "../../assets/indonesia/landmarks/landmark-prambanan.webp";
import ulunDanuImage from "../../assets/indonesia/landmarks/landmark-ulun-danu.webp";
import tanahLotImage from "../../assets/indonesia/landmarks/tanah-lot.webp";
import tangkubanPerahuImage from "../../assets/indonesia/landmarks/tangkuban-perahu.webp";
import "../../styles/indonesia/indonesia-story.css";
import "../../styles/indonesia/indonesia-carousel.css";
import "../../styles/indonesia/indonesia-landmarks.css";

const landmarks = [
  { id: "borobudur", image: borobudurImage },
  { id: "prambanan", image: prambananImage },
  { id: "ulunDanu", image: ulunDanuImage },
  { id: "tanahLot", image: tanahLotImage },
  { id: "tangkubanPerahu", image: tangkubanPerahuImage },
];

function IndonesiaLandmarks() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const trackRef = useRef(null);
  const { t } = useTranslation();

  useCarouselScrollSync(trackRef, setActiveLandmark);

  useAutoAdvanceCarousel({
    carouselRef: trackRef,
    itemCount: landmarks.length,
    activeIndex: activeLandmark,
    setActiveIndex: setActiveLandmark,
    advanceTrack: true,
  });

  const showLandmark = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex =
      (activeLandmark + direction + landmarks.length) % landmarks.length;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: "smooth",
    });
  };

  const currentLandmark = landmarks[activeLandmark];

  return (
    <section
      className="indonesia-story indonesia-landmarks"
      id="indonesia-landmarks"
      aria-labelledby="indonesia-landmarks-title"
    >
      <div className="indonesia-story-copy">
        <p className="indonesia-kicker">
          {t("indonesia.sections.landmarks")}
        </p>
        <p className="indonesia-story-count">
          {String(activeLandmark + 1).padStart(2, "0")} /{" "}
          {String(landmarks.length).padStart(2, "0")}
        </p>
        <h2 id="indonesia-landmarks-title">
          {t(`indonesia.landmarks.${currentLandmark.id}.name`)}
        </h2>
        <p className="indonesia-story-description">
          {t(`indonesia.landmarks.${currentLandmark.id}.description`)}
        </p>
        <p className="indonesia-story-place">
          <FiMapPin aria-hidden="true" />
          <span>{t(`indonesia.landmarks.${currentLandmark.id}.place`)}</span>
        </p>
      </div>

      <div className="indonesia-story-gallery">
        <div
          className="indonesia-gallery-track"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label={t("indonesia.navigation.landmarkGallery")}
        >
          {landmarks.map((landmark, index) => (
            <div
              className="indonesia-gallery-slide"
              key={landmark.id}
              aria-hidden={index !== activeLandmark}
            >
              <img
                src={landmark.image}
                alt={t(`indonesia.landmarks.${landmark.id}.alt`)}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
          ))}
        </div>

        <button
          className="indonesia-gallery-button indonesia-gallery-button-prev"
          type="button"
          onClick={() => showLandmark(-1)}
          aria-label={t("indonesia.navigation.previousLandmark")}
        >
          <FiChevronLeft aria-hidden="true" />
        </button>
        <button
          className="indonesia-gallery-button indonesia-gallery-button-next"
          type="button"
          onClick={() => showLandmark(1)}
          aria-label={t("indonesia.navigation.nextLandmark")}
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default IndonesiaLandmarks;
