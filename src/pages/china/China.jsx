import ChinaCuisine from "./ChinaCuisine";
import ChinaDescription from "./ChinaDescription";
import ChinaFestival from "./ChinaFestival";
import ChinaLandmark from "./ChinaLandmark";
import ChinaSeasons from "./ChinaSeasons";

function China() {
  return (
    <main className="china-content">
      <ChinaDescription />
      <hr className="china-description-separator" />
      <ChinaSeasons />
      <hr />
      <ChinaLandmark />
      <hr />
      <ChinaCuisine />
      <hr />
      <ChinaFestival />
    </main>
  );
}

export default China;
