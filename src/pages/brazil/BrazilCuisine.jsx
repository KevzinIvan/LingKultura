import { useState } from "react";
import { useTranslation } from "react-i18next";
import feijoadaImage from "../../assets/Brazil/cuisine/feijoada.webp";
import moquecaImage from "../../assets/Brazil/cuisine/moqueca.webp";
import paoDeQueijoImage from "../../assets/Brazil/cuisine/pao-de-queijo.webp";
import acarajeImage from "../../assets/Brazil/cuisine/acaraje.webp";
import brigadeiroImage from "../../assets/Brazil/cuisine/brigadeiro.webp";
import BrazilStoryCarousel from "./BrazilStoryCarousel";

const dishes = [
  { id: "feijoada", image: feijoadaImage },
  { id: "moqueca", image: moquecaImage },
  { id: "paoDeQueijo", image: paoDeQueijoImage },
  { id: "acaraje", image: acarajeImage },
  { id: "brigadeiro", image: brigadeiroImage },
];

function BrazilCuisine() {
  const [activeDish, setActiveDish] = useState(0);
  const { t } = useTranslation();
  const items = dishes.map(({ id, image }) => ({
    id,
    image,
    name: t(`brazil.cuisine.${id}.name`),
    subtitle: t(`brazil.cuisine.${id}.type`),
    alt: t(`brazil.cuisine.${id}.alt`),
    description: t(`brazil.cuisine.${id}.description`),
    detail: t(`brazil.cuisine.${id}.detail`),
  }));

  return (
    <BrazilStoryCarousel
      id="brazil-cuisine"
      label={t("brazil.sections.cuisine")}
      galleryLabel={t("brazil.navigation.cuisineGallery")}
      prevLabel={t("brazil.navigation.previousCuisine")}
      nextLabel={t("brazil.navigation.nextCuisine")}
      items={items}
      activeIndex={activeDish}
      setActiveIndex={setActiveDish}
      galleryFirst
    />
  );
}

export default BrazilCuisine;
