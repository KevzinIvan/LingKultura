import MoroccoCuisine from "./MoroccoCuisine";
import MoroccoDescription from "./MoroccoDescription";
import MoroccoFestival from "./MoroccoFestival";
import MoroccoLandmark from "./MoroccoLandmark";
import MoroccoPillars from "./MoroccoPillars";

function Morocco() {
  return (
    <main className="morocco-content">
      <MoroccoDescription />
      <hr className="morocco-section-divider" />
      <MoroccoPillars />
      <hr className="morocco-section-divider" />
      <MoroccoLandmark />
      <hr className="morocco-section-divider" />
      <MoroccoCuisine />
      <hr className="morocco-section-divider" />
      <MoroccoFestival />
    </main>
  );
}

export default Morocco;
