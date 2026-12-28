import { useState } from "react";
import { useTranslation } from "react-i18next";
import meatPieImage from "../../assets/Australia/cuisine/meat-pie.webp";
import pavlovaImage from "../../assets/Australia/cuisine/pavlova.webp";
import lamingtonImage from "../../assets/Australia/cuisine/lamington.webp";
import anzacImage from "../../assets/Australia/cuisine/anzac-biscuits.webp";
import barramundiImage from "../../assets/Australia/cuisine/barramundi.webp";
import AustraliaStoryCarousel from "./AustraliaStoryCarousel";

const dishes = [
  { id: "meatPie", image: meatPieImage },
  { id: "barramundi", image: barramundiImage },
  { id: "lamington", image: lamingtonImage },
  { id: "pavlova", image: pavlovaImage },
  { id: "anzacBiscuits", image: anzacImage },
];

function AustraliaCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();
  const items = dishes.map(({ id, image }) => ({
    id,
    image,
    name: t(`australia.cuisine.${id}.name`),
    subtitle: t(`australia.cuisine.${id}.type`),
    alt: t(`australia.cuisine.${id}.alt`),
    description: t(`australia.cuisine.${id}.description`),
    detail: t(`australia.cuisine.${id}.detail`),
  }));

  return (
    <AustraliaStoryCarousel
      id="australia-cuisine"
      label={t("australia.sections.cuisine")}
      detailLabel={t("common.shortRecipe")}
      galleryLabel={t("australia.navigation.cuisineGallery")}
      prevLabel={t("australia.navigation.previousCuisine")}
      nextLabel={t("australia.navigation.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default AustraliaCuisine;
