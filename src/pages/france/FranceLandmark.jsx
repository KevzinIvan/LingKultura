import { useState } from "react";
import { useTranslation } from "react-i18next";
import franceImage from "../../assets/France.webp";
import louvreImage from "../../assets/France/landmarks/louvre.webp";
import notreDameImage from "../../assets/France/landmarks/notre-dame.webp";
import versaillesImage from "../../assets/France/landmarks/versailles.webp";
import montSaintMichelImage from "../../assets/France/regions/normandy.webp";
import FranceStoryCarousel from "./FranceStoryCarousel";

const landmarks = [
  { id: "eiffelTower", image: franceImage },
  { id: "versailles", image: versaillesImage },
  { id: "montSaintMichel", image: montSaintMichelImage },
  { id: "louvre", image: louvreImage },
  { id: "notreDame", image: notreDameImage },
];

function FranceLandmark() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();
  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`france.landmarks.${id}.name`),
    subtitle: t(`france.landmarks.${id}.subtitle`),
    place: t(`france.landmarks.${id}.place`),
    alt: t(`france.landmarks.${id}.alt`),
    description: t(`france.landmarks.${id}.description`),
  }));

  return (
    <FranceStoryCarousel
      id="france-landmarks"
      label={t("france.sections.landmarks")}
      galleryLabel={t("france.navigation.landmarkGallery")}
      prevLabel={t("france.navigation.previousLandmark")}
      nextLabel={t("france.navigation.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default FranceLandmark;
