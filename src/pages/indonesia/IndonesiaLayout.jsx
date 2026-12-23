import { Outlet } from "react-router-dom";
import IndonesiaPageScroll from "./IndonesiaPageScroll";
import IndonesiaSummary from "./IndonesiaSummary";

function IndonesiaLayout() {
  return (
    <IndonesiaPageScroll>
      <IndonesiaSummary />
      <Outlet />
    </IndonesiaPageScroll>
  );
}

export default IndonesiaLayout;
