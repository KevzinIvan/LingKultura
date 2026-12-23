import IndonesiaCuisine from "./IndonesiaCuisine";
import IndonesiaDescription from "./IndonesiaDescription";
import IndonesiaFestivals from "./IndonesiaFestivals";
import IndonesiaLandmarks from "./IndonesiaLandmarks";
import IndonesiaRegions from "./IndonesiaRegions";

function Indonesia() {
  return (
    <main className="indonesia-content">
      <IndonesiaDescription />
      <hr />
      <IndonesiaRegions />
      <hr />
      <IndonesiaLandmarks />
      <hr />
      <IndonesiaCuisine />
      <hr />
      <IndonesiaFestivals />
    </main>
  );
}

export default Indonesia;
