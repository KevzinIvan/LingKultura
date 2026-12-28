import { useState } from "react";
import { useTranslation } from "react-i18next";
import tagineImage from "../../assets/Morocco/cuisine/tagine.webp";
import couscousImage from "../../assets/Morocco/cuisine/couscous.webp";
import mintTeaImage from "../../assets/Morocco/cuisine/mint-tea-pastries.webp";
import spiceMarketImage from "../../assets/Morocco/cuisine/spice-market.webp";
import jemaaFoodTableImage from "../../assets/Morocco/cuisine/jemaa-food-table.webp";
import MoroccoStoryCarousel from "./MoroccoStoryCarousel";

const dishes = [
  { id: "tagine", image: tagineImage },
  { id: "couscous", image: couscousImage },
  { id: "mintTea", image: mintTeaImage },
  { id: "spices", image: spiceMarketImage },
  { id: "jemaaFood", image: jemaaFoodTableImage },
];

function MoroccoCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();
  const items = dishes.map(({ id, image }) => ({
    id,
    image,
    name: t(`morocco.cuisine.${id}.name`),
    subtitle: t(`morocco.cuisine.${id}.type`),
    alt: t(`morocco.cuisine.${id}.alt`),
    description: t(`morocco.cuisine.${id}.description`),
    recipe: t(`morocco.cuisine.${id}.recipe`),
  }));

  return (
    <MoroccoStoryCarousel
      id="morocco-cuisine"
      label={t("morocco.sections.cuisine")}
      galleryLabel={t("morocco.navigation.cuisineGallery")}
      prevLabel={t("morocco.navigation.previousCuisine")}
      nextLabel={t("morocco.navigation.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default MoroccoCuisine;
