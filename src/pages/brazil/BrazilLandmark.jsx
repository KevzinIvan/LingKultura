import { useState } from "react";
import { useTranslation } from "react-i18next";
import christRedeemerImage from "../../assets/brazil/landmarks/christ-redeemer.webp";
import iguazuImage from "../../assets/brazil/landmarks/iguazu-falls.webp";
import amazonTheatreImage from "../../assets/brazil/landmarks/amazon-theatre.webp";
import brasiliaCathedralImage from "../../assets/brazil/landmarks/brasilia-cathedral.webp";
import lencoisImage from "../../assets/brazil/landmarks/lencois-maranhenses.webp";
import BrazilStoryCarousel from "./BrazilStoryCarousel";

const landmarks = [
  { id: "christRedeemer", image: christRedeemerImage },
  { id: "iguazuFalls", image: iguazuImage },
  { id: "amazonTheatre", image: amazonTheatreImage },
  { id: "brasiliaCathedral", image: brasiliaCathedralImage },
  { id: "lencoisMaranhenses", image: lencoisImage },
];

function BrazilLandmark() {
  const [activeLandmark, setActiveLandmark] = useState(0);
  const { t } = useTranslation();
  const items = landmarks.map(({ id, image }) => ({
    id,
    image,
    name: t(`brazil.landmarks.${id}.name`),
    subtitle: t(`brazil.landmarks.${id}.subtitle`),
    place: t(`brazil.landmarks.${id}.place`),
    alt: t(`brazil.landmarks.${id}.alt`),
    description: t(`brazil.landmarks.${id}.description`),
  }));

  return (
    <BrazilStoryCarousel
      id="brazil-landmarks"
      label={t("brazil.sections.landmarks")}
      galleryLabel={t("brazil.navigation.landmarkGallery")}
      prevLabel={t("brazil.navigation.previousLandmark")}
      nextLabel={t("brazil.navigation.nextLandmark")}
      items={items}
      activeIndex={activeLandmark}
      setActiveIndex={setActiveLandmark}
    />
  );
}

export default BrazilLandmark;
