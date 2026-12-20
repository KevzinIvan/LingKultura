import { useState } from "react";
import { useTranslation } from "react-i18next";
import gyeongbokgungImage from "../../assets/korea/landmarks/gyeongbokgung.webp";
import nSeoulTowerImage from "../../assets/korea/landmarks/n-seoul-tower.webp";
import bukchonHanokImage from "../../assets/korea/landmarks/bukchon-hanok.webp";
import gwanganBridgeImage from "../../assets/korea/landmarks/gwangan-bridge.webp";
import jejuIslandImage from "../../assets/korea/landmarks/jeju-island.webp";
import KoreaStoryCarousel from "./KoreaStoryCarousel";
import "../../styles/korea/Korea-landmarks.css";

const landmarks = [
  { id: "gyeongbokgung", image: gyeongbokgungImage },
  { id: "nSeoulTower", image: nSeoulTowerImage },
  { id: "bukchonHanok", image: bukchonHanokImage },
  { id: "gwanganBridge", image: gwanganBridgeImage },
  { id: "jejuIsland", image: jejuIslandImage },
];

function KoreaLandmark() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();

  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`korea.landmarks.${id}.name`),
    place: t(`korea.landmarks.${id}.place`),
    alt: t(`korea.landmarks.${id}.alt`),
    subtitle: t(`korea.landmarks.${id}.subtitle`),
    description: t(`korea.landmarks.${id}.description`),
  }));

  return (
    <KoreaStoryCarousel
      id="landmarks"
      label={t("korea.sections.landmarks")}
      galleryLabel={t("common.landmarkGallery")}
      prevLabel={t("common.previousLandmark")}
      nextLabel={t("common.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default KoreaLandmark;
