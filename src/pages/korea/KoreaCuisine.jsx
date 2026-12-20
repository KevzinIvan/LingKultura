import { useState } from "react";
import { useTranslation } from "react-i18next";
import bibimbapImage from "../../assets/korea/cuisine/bibimbap.webp";
import kbbqImage from "../../assets/korea/cuisine/kbbq.webp";
import kimchiImage from "../../assets/korea/cuisine/banchan-kimchi.webp";
import ramyeonImage from "../../assets/korea/cuisine/ramyeon.webp";
import streetFoodImage from "../../assets/korea/cuisine/street-food.webp";
import KoreaStoryCarousel from "./KoreaStoryCarousel";
import "../../styles/korea/Korea-cuisine.css";

const cuisine = [
  { id: "bibimbap", image: bibimbapImage },
  { id: "kbbq", image: kbbqImage },
  { id: "kimchi", image: kimchiImage },
  { id: "ramyeon", image: ramyeonImage },
  { id: "streetFood", image: streetFoodImage },
];

function KoreaCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();

  const items = cuisine.map(({ id, image }) => ({
    id,
    image,
    name: t(`korea.cuisine.${id}.name`),
    subtitle: t(`korea.cuisine.${id}.subtitle`),
    alt: t(`korea.cuisine.${id}.alt`),
    description: t(`korea.cuisine.${id}.description`),
    detail: t(`korea.cuisine.${id}.detail`),
  }));

  return (
    <KoreaStoryCarousel
      id="cuisine"
      label={t("korea.sections.cuisine")}
      galleryLabel={t("common.cuisineGallery")}
      prevLabel={t("common.previousCuisine")}
      nextLabel={t("common.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default KoreaCuisine;
