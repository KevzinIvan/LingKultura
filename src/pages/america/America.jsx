import AmericaCuisine from "./AmericaCuisine";
import AmericaDescription from "./AmericaDescription";
import AmericaFestivals from "./AmericaFestivals";
import AmericaLandmarks from "./AmericaLandmarks";
import AmericaRegions from "./AmericaRegions";

function America() {
  return (
    <main className="america-content">
      <AmericaDescription />
      <hr />
      <AmericaRegions />
      <hr />
      <AmericaLandmarks />
      <hr />
      <AmericaCuisine />
      <hr />
      <AmericaFestivals />
    </main>
  );
}

export default America;
