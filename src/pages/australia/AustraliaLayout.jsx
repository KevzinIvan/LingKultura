import { Outlet } from "react-router-dom";
import AustraliaPageScroll from "./AustraliaPageScroll";
import AustraliaSummary from "./AustraliaSummary";
import "../../styles/australia/australia.css";
import "../../styles/australia/australia-dialects.css";

function AustraliaLayout() {
  return (
    <AustraliaPageScroll>
      <AustraliaSummary />
      <Outlet />
    </AustraliaPageScroll>
  );
}

export default AustraliaLayout;
