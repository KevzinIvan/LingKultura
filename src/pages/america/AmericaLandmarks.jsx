import { useState } from "react";
import { useTranslation } from "react-i18next";
import statueImage from "../../assets/america/landmarks/statue-of-liberty.webp";
import canyonImage from "../../assets/america/landmarks/grand-canyon.webp";
import bridgeImage from "../../assets/america/landmarks/golden-gate-bridge.webp";
import yellowstoneImage from "../../assets/america/landmarks/yellowstone.webp";
import rushmoreImage from "../../assets/america/landmarks/mount-rushmore.webp";
import AmericaStoryCarousel from "./AmericaStoryCarousel";

const landmarks = [
  { id: "statueOfLiberty", image: statueImage },
  { id: "grandCanyon", image: canyonImage },
  { id: "goldenGate", image: bridgeImage },
  { id: "yellowstone", image: yellowstoneImage },
  { id: "mountRushmore", image: rushmoreImage },
];

function AmericaLandmarks() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();
  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`america.landmarks.${id}.name`),
    place: t(`america.landmarks.${id}.place`),
    alt: t(`america.landmarks.${id}.alt`),
    description: t(`america.landmarks.${id}.description`),
  }));

  return (
    <AmericaStoryCarousel
      id="america-landmarks"
      label={t("america.sections.landmarks")}
      galleryLabel={t("america.navigation.landmarkGallery")}
      prevLabel={t("america.navigation.previousLandmark")}
      nextLabel={t("america.navigation.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default AmericaLandmarks;
