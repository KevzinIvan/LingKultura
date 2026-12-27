import { useState } from "react";
import { useTranslation } from "react-i18next";
import baguetteImage from "../../assets/France/cuisine/baguette.webp";
import croissantImage from "../../assets/France/cuisine/croissant.webp";
import cremeBruleeImage from "../../assets/France/cuisine/creme-brulee.webp";
import macaronsImage from "../../assets/France/cuisine/macarons.webp";
import ratatouilleImage from "../../assets/France/cuisine/ratatouille.webp";
import FranceStoryCarousel from "./FranceStoryCarousel";

const dishes = [
  { id: "croissant", image: croissantImage },
  { id: "baguette", image: baguetteImage },
  { id: "ratatouille", image: ratatouilleImage },
  { id: "cremeBrulee", image: cremeBruleeImage },
  { id: "macarons", image: macaronsImage },
];

function FranceCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();
  const items = dishes.map(({ id, image }) => ({
    id,
    image,
    name: t(`france.cuisine.${id}.name`),
    subtitle: t(`france.cuisine.${id}.type`),
    alt: t(`france.cuisine.${id}.alt`),
    description: t(`france.cuisine.${id}.description`),
    detail: t(`france.cuisine.${id}.detail`),
  }));

  return (
    <FranceStoryCarousel
      id="france-cuisine"
      label={t("france.sections.cuisine")}
      galleryLabel={t("france.navigation.cuisineGallery")}
      prevLabel={t("france.navigation.previousCuisine")}
      nextLabel={t("france.navigation.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default FranceCuisine;
