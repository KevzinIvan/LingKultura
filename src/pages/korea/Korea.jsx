import KoreaCuisine from "./KoreaCuisine";
import KoreaDescription from "./KoreaDescription";
import KoreaFestival from "./KoreaFestival";
import KoreaLandmark from "./KoreaLandmark";
import KoreaSeasons from "./KoreaSeasons";

function Korea() {
  return (
    <main className="korea-content">
      <KoreaDescription />
      <hr className="korea-description-separator" />
      <KoreaSeasons />
      <hr />
      <KoreaLandmark />
      <hr />
      <KoreaCuisine />
      <hr />
      <KoreaFestival />
    </main>
  );
}

export default Korea;
