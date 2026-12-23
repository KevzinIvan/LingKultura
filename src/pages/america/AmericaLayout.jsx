import { Outlet } from "react-router-dom";
import AmericaPageScroll from "./AmericaPageScroll";
import AmericaSummary from "./AmericaSummary";
import "../../styles/america/America.css";
import "../../styles/america/America-overview.css";
import "../../styles/america/America-stories.css";
import "../../styles/america/America-festivals.css";
import "../../styles/america/America-responsive.css";

function AmericaLayout() {
  return (
    <AmericaPageScroll>
      <AmericaSummary />
      <Outlet />
    </AmericaPageScroll>
  );
}

export default AmericaLayout;
