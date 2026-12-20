import JapanCuisine from "./JapanCuisine";
import JapanDescription from "./JapanDescription";
import JapanFestival from "./JapanFestival";
import JapanLandmark from "./JapanLandmark";
import JapanPageScroll from "./JapanPageScroll";
import JapanSeasons from "./JapanSeasons";
import JapanSummary from "./JapanSummary";
import "../../styles/japan/Japan.css";
import "../../styles/japan/Japan-responsive.css";

function Japan() {
  return (
    <JapanPageScroll>
      <JapanSummary />

      <main className="japan-content">
        <JapanDescription />
        <hr className="japan-description-separator" />
        <JapanSeasons />
        <hr />
        <JapanLandmark />
        <hr />
        <JapanCuisine />
        <hr />
        <JapanFestival />
      </main>
    </JapanPageScroll>
  );
}

export default Japan;
