import { Outlet } from "react-router-dom";
import AustraliaPageScroll from "./AustraliaPageScroll";
import AustraliaSummary from "./AustraliaSummary";
import "../../styles/australia/Australia.css";
import "../../styles/australia/Australia-dialects.css";

function AustraliaLayout() {
  return (
    <AustraliaPageScroll>
      <AustraliaSummary />
      <Outlet />
    </AustraliaPageScroll>
  );
}

export default AustraliaLayout;
