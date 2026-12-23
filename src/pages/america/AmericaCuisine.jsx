import { useState } from "react";
import { useTranslation } from "react-i18next";
import burgerImage from "../../assets/America/cuisine/cheeseburger.webp";
import pieImage from "../../assets/America/cuisine/apple-pie.webp";
import barbecueImage from "../../assets/America/cuisine/barbecue-ribs.webp";
import phillyCheesesteakImage from "../../assets/America/cuisine/philly-cheesesteak.webp";
import chickenImage from "../../assets/America/cuisine/fried-chicken.webp";
import AmericaStoryCarousel from "./AmericaStoryCarousel";

const dishes = [
  { id: "cheeseburger", image: burgerImage },
  { id: "barbecue", image: barbecueImage },
  { id: "applePie", image: pieImage },
  { id: "phillyCheesesteak", image: phillyCheesesteakImage },
  { id: "friedChicken", image: chickenImage },
];

function AmericaCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();
  const items = dishes.map(({ id, image }) => ({
    id,
    image,
    name: t(`america.cuisine.${id}.name`),
    subtitle: t(`america.cuisine.${id}.type`),
    alt: t(`america.cuisine.${id}.alt`),
    description: t(`america.cuisine.${id}.description`),
    detail: t(`america.cuisine.${id}.recipe`),
  }));

  return (
    <AmericaStoryCarousel
      id="america-cuisine"
      label={t("america.sections.cuisine")}
      galleryLabel={t("america.navigation.cuisineGallery")}
      prevLabel={t("america.navigation.previousCuisine")}
      nextLabel={t("america.navigation.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default AmericaCuisine;
