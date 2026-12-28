import { useState } from "react";
import { useTranslation } from "react-i18next";
import hassanIIMosqueImage from "../../assets/morocco/landmarks/hassan-ii-mosque.webp";
import koutoubiaImage from "../../assets/morocco/landmarks/koutoubia-mosque.webp";
import aitBenhaddouImage from "../../assets/morocco/landmarks/ait-benhaddou.webp";
import chefchaouenImage from "../../assets/morocco/landmarks/chefchaouen.webp";
import merzougaImage from "../../assets/morocco/landmarks/merzouga-dunes.webp";
import MoroccoStoryCarousel from "./MoroccoStoryCarousel";

const landmarks = [
  { id: "hassanIIMosque", image: hassanIIMosqueImage },
  { id: "koutoubiaMosque", image: koutoubiaImage },
  { id: "aitBenhaddou", image: aitBenhaddouImage },
  { id: "chefchaouen", image: chefchaouenImage },
  { id: "merzouga", image: merzougaImage },
];

function MoroccoLandmark() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();
  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`morocco.landmarks.${id}.name`),
    subtitle: t(`morocco.landmarks.${id}.subtitle`),
    place: t(`morocco.landmarks.${id}.place`),
    alt: t(`morocco.landmarks.${id}.alt`),
    description: t(`morocco.landmarks.${id}.description`),
  }));

  return (
    <MoroccoStoryCarousel
      id="morocco-landmarks"
      label={t("morocco.sections.landmarks")}
      galleryLabel={t("morocco.navigation.landmarkGallery")}
      prevLabel={t("morocco.navigation.previousLandmark")}
      nextLabel={t("morocco.navigation.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default MoroccoLandmark;
