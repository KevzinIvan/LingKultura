import { useState } from "react";
import { useTranslation } from "react-i18next";
import sydneyImage from "../../assets/australia/landmarks/sydney-opera-house.webp";
import uluruImage from "../../assets/australia/landmarks/uluru.webp";
import reefImage from "../../assets/australia/landmarks/great-barrier-reef.webp";
import apostlesImage from "../../assets/australia/landmarks/twelve-apostles.webp";
import daintreeImage from "../../assets/australia/landmarks/daintree-rainforest.webp";
import AustraliaStoryCarousel from "./AustraliaStoryCarousel";

const landmarks = [
  { id: "sydneyOperaHouse", image: sydneyImage },
  { id: "uluru", image: uluruImage },
  { id: "greatBarrierReef", image: reefImage },
  { id: "twelveApostles", image: apostlesImage },
  { id: "daintree", image: daintreeImage },
];

function AustraliaLandmarks() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();
  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`australia.landmarks.${id}.name`),
    place: t(`australia.landmarks.${id}.place`),
    alt: t(`australia.landmarks.${id}.alt`),
    description: t(`australia.landmarks.${id}.description`),
  }));

  return (
    <AustraliaStoryCarousel
      id="australia-landmarks"
      label={t("australia.sections.landmarks")}
      galleryLabel={t("australia.navigation.landmarkGallery")}
      prevLabel={t("australia.navigation.previousLandmark")}
      nextLabel={t("australia.navigation.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default AustraliaLandmarks;
