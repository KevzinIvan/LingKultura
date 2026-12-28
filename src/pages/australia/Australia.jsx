import AustraliaCuisine from "./AustraliaCuisine";
import AustraliaDescription from "./AustraliaDescription";
import AustraliaFestivals from "./AustraliaFestivals";
import AustraliaLandmarks from "./AustraliaLandmarks";
import AustraliaRegions from "./AustraliaRegions";

function Australia() {
  return (
    <main className="australia-content">
      <AustraliaDescription />
      <hr />
      <AustraliaRegions />
      <hr />
      <AustraliaLandmarks />
      <hr />
      <AustraliaCuisine />
      <hr />
      <AustraliaFestivals />
    </main>
  );
}

export default Australia;
