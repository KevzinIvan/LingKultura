import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import useAutoAdvanceCarousel from "../../hooks/useAutoAdvanceCarousel";
import useCarouselScrollSync from "../../hooks/useCarouselScrollSync";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import asakusaImage from "../../assets/japan/landmarks/Asakusa.webp";
import glicoManImage from "../../assets/japan/landmarks/Glico-Man.webp";
import kyotoImage from "../../assets/japan/landmarks/Kyoto.webp";
import mountFujiImage from "../../assets/japan/landmarks/Mount-Fuji.webp";
import shibuyaImage from "../../assets/japan/landmarks/Shibuya-Crossing.webp";
import JapanTermHighlight from "./JapanTermHighlight";
import "../../styles/japan/japan-carousel.css";
import "../../styles/japan/japan-landmarks.css";

const landmarks = [
  { id: "mountFuji", src: mountFujiImage },
  { id: "sensoji", src: asakusaImage },
  { id: "yasakaPagoda", src: kyotoImage },
  { id: "shibuyaCrossing", src: shibuyaImage },
  { id: "glicoRunningMan", src: glicoManImage },
];

function JapanLandmark() {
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
      className="japan-landmarks"
      aria-labelledby="japan-landmarks-title"
    >
      <div className="japan-landmark-copy">
        <p className="angka">{t("japan.sections.landmarks")}</p>
        <p className="japan-landmark-count">
          {String(activeLandmark + 1).padStart(2, "0")} /{" "}
          {String(landmarks.length).padStart(2, "0")}
        </p>
        <h2 id="japan-landmarks-title">
          {t(`japan.landmarks.${currentLandmark.id}.name`)}
        </h2>
        <p className="japan-landmark-description">
          <JapanTermHighlight>
            {t(`japan.landmarks.${currentLandmark.id}.description`)}
          </JapanTermHighlight>
        </p>
        <p className="japan-landmark-place">
          <FiMapPin aria-hidden="true" />
          <span>{t(`japan.landmarks.${currentLandmark.id}.place`)}</span>
        </p>
      </div>

      <div className="japan-landmark-gallery">
        <div
          className="japan-gallery-track"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label={t("common.landmarkGallery")}
        >
          {landmarks.map((landmark, index) => (
            <div
              className="japan-gallery-slide"
              key={landmark.id}
              aria-hidden={index !== activeLandmark}
            >
              <img
                src={landmark.src}
                alt={t(`japan.landmarks.${landmark.id}.alt`)}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>

        <button
          className="japan-gallery-button japan-gallery-button-prev"
          type="button"
          onClick={() => showLandmark(-1)}
          aria-label={t("common.previousLandmark")}
        >
          <FiChevronLeft aria-hidden="true" />
        </button>
        <button
          className="japan-gallery-button japan-gallery-button-next"
          type="button"
          onClick={() => showLandmark(1)}
          aria-label={t("common.nextLandmark")}
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default JapanLandmark;
