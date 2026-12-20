import { useState } from "react";
import { useTranslation } from "react-i18next";
import dandanNoodlesImage from "../../assets/china/cuisine/anh-tuan-to-hGeGkdSOkCg-unsplash.webp";
import dimSumImage from "../../assets/china/cuisine/febrian-zakaria-BnDPpaHR9RQ-unsplash.webp";
import wontonSoupImage from "../../assets/china/cuisine/luke-johnson-xqiTvFFee6Y-unsplash.webp";
import springRollsImage from "../../assets/china/cuisine/tommao-wang-5L-7s-OSjlo-unsplash.webp";
import dumplingsImage from "../../assets/china/cuisine/yu-o8awPHmAzh8-unsplash.webp";
import ChinaStoryCarousel from "./ChinaStoryCarousel";
import "../../styles/china/China-cuisine.css";

const cuisine = [
  { id: "dumplings", image: dumplingsImage },
  { id: "dimSum", image: dimSumImage },
  { id: "wontonSoup", image: wontonSoupImage },
  { id: "springRolls", image: springRollsImage },
  { id: "dandanNoodles", image: dandanNoodlesImage },
];

function ChinaCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();

  const items = cuisine.map(({ id, image }) => ({
    id,
    image,
    name: t(`china.cuisine.${id}.name`),
    subtitle: t(`china.cuisine.${id}.subtitle`),
    alt: t(`china.cuisine.${id}.alt`),
    description: t(`china.cuisine.${id}.description`),
    detail: t(`china.cuisine.${id}.detail`),
  }));

  return (
    <ChinaStoryCarousel
      id="cuisine"
      label={t("china.sections.cuisine")}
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

export default ChinaCuisine;
