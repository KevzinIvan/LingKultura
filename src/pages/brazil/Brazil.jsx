import BrazilCuisine from "./BrazilCuisine";
import BrazilDescription from "./BrazilDescription";
import BrazilFestival from "./BrazilFestival";
import BrazilLandmark from "./BrazilLandmark";
import BrazilPillars from "./BrazilPillars";

function Brazil() {
  return (
    <main className="brazil-content">
      <BrazilDescription />
      <hr className="brazil-section-divider" />
      <BrazilPillars />
      <hr className="brazil-section-divider" />
      <BrazilLandmark />
      <hr className="brazil-section-divider" />
      <BrazilCuisine />
      <hr className="brazil-section-divider" />
      <BrazilFestival />
    </main>
  );
}

export default Brazil;
