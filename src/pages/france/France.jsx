import FranceCuisine from "./FranceCuisine";
import FranceDescription from "./FranceDescription";
import FranceFestival from "./FranceFestival";
import FranceLandmark from "./FranceLandmark";
import FrancePillars from "./FrancePillars";

function France() {
  return (
    <main className="france-content">
      <FranceDescription />
      <hr className="france-section-divider" />
      <FrancePillars />
      <hr className="france-section-divider" />
      <FranceLandmark />
      <hr className="france-section-divider" />
      <FranceCuisine />
      <hr className="france-section-divider" />
      <FranceFestival />
    </main>
  );
}

export default France;
