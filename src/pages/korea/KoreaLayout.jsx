import { Outlet } from "react-router-dom";
import KoreaPageScroll from "./KoreaPageScroll";
import KoreaSummary from "./KoreaSummary";
import "../../styles/korea/korea.css";
import "../../styles/korea/korea-responsive.css";

function KoreaLayout() {
  return (
    <KoreaPageScroll>
      <KoreaSummary />
      <Outlet />
    </KoreaPageScroll>
  );
}

export default KoreaLayout;
