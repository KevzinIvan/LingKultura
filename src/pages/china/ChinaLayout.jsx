import { Outlet } from "react-router-dom";
import ChinaPageScroll from "./ChinaPageScroll";
import ChinaSummary from "./ChinaSummary";
import "../../styles/china/china.css";
import "../../styles/china/china-responsive.css";

function ChinaLayout() {
  return (
    <ChinaPageScroll>
      <ChinaSummary />
      <Outlet />
    </ChinaPageScroll>
  );
}

export default ChinaLayout;
