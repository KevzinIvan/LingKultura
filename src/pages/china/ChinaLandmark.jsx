import { useState } from "react";
import { useTranslation } from "react-i18next";
import greatWallImage from "../../assets/china/great-wall.webp";
import potalaPalaceImage from "../../assets/china/landmark/kelly-wang-42tCpKrMq2s-unsplash.webp";
import terracottaArmyImage from "../../assets/china/landmark/falco-negenman-40GHwZZSDac-unsplash.webp";
import forbiddenCityImage from "../../assets/china/landmark/tommao-wang-YvbOyhgx1qk-unsplash.webp";
import shanghaiImage from "../../assets/china/landmark/yeh-xintong-eRaOD5vA3-Q-unsplash.webp";
import ChinaStoryCarousel from "./ChinaStoryCarousel";
import "../../styles/china/China-landmarks.css";

const landmarks = [
  { id: "greatWall", image: greatWallImage },
  { id: "forbiddenCity", image: forbiddenCityImage },
  { id: "terracottaArmy", image: terracottaArmyImage },
  { id: "potalaPalace", image: potalaPalaceImage },
  { id: "theBund", image: shanghaiImage },
];

function ChinaLandmark() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();

  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`china.landmarks.${id}.name`),
    place: t(`china.landmarks.${id}.place`),
    alt: t(`china.landmarks.${id}.alt`),
    subtitle: t(`china.landmarks.${id}.subtitle`),
    description: t(`china.landmarks.${id}.description`),
  }));

  return (
    <ChinaStoryCarousel
      id="landmarks"
      label={t("china.sections.landmarks")}
      galleryLabel={t("common.landmarkGallery")}
      prevLabel={t("common.previousLandmark")}
      nextLabel={t("common.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default ChinaLandmark;
