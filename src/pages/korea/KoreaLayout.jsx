import { Outlet } from "react-router-dom";
import KoreaPageScroll from "./KoreaPageScroll";
import KoreaSummary from "./KoreaSummary";
import "../../styles/korea/Korea.css";
import "../../styles/korea/Korea-responsive.css";

function KoreaLayout() {
  return (
    <KoreaPageScroll>
      <KoreaSummary />
      <Outlet />
    </KoreaPageScroll>
  );
}

export default KoreaLayout;
