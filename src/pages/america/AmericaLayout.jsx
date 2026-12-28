import { Outlet } from "react-router-dom";
import AmericaPageScroll from "./AmericaPageScroll";
import AmericaSummary from "./AmericaSummary";
import "../../styles/america/america.css";
import "../../styles/america/america-overview.css";
import "../../styles/america/america-stories.css";
import "../../styles/america/america-festivals.css";
import "../../styles/america/america-responsive.css";

function AmericaLayout() {
  return (
    <AmericaPageScroll>
      <AmericaSummary />
      <Outlet />
    </AmericaPageScroll>
  );
}

export default AmericaLayout;
