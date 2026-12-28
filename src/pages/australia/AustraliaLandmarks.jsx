import { useState } from "react";
import { useTranslation } from "react-i18next";
import sydneyImage from "../../assets/Australia/landmarks/sydney-opera-house.jpg";
import uluruImage from "../../assets/Australia/landmarks/uluru.jpg";
import reefImage from "../../assets/Australia/landmarks/great-barrier-reef.jpg";
import apostlesImage from "../../assets/Australia/landmarks/twelve-apostles.jpg";
import daintreeImage from "../../assets/Australia/landmarks/daintree-rainforest.jpg";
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
