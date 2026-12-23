import { Scrollbar } from "react-scrollbars-custom";
import "../../styles/indonesia/Indonesia.css";
import "../../styles/indonesia/Indonesia-scrollbar.css";
import "../../styles/indonesia/Indonesia-responsive.css";

const trackYProps = {
  style: {
    top: 12,
    right: 1,
    bottom: 12,
    width: 8,
    height: "calc(100% - 24px)",
    borderRadius: 999,
    background: "rgba(16, 24, 32, 0.12)",
  },
};

const thumbYProps = {
  style: {
    borderRadius: 999,
    background: "#C83E45",
  },
};

function IndonesiaPageScroll({ children }) {
  return (
    <Scrollbar
      className="indonesia-page"
      style={{ width: "100%", height: "100svh" }}
      noScrollX
      permanentTrackY
      scrollerProps={{ className: "indonesia-page-scroller" }}
      trackYProps={trackYProps}
      thumbYProps={thumbYProps}
    >
      {children}
    </Scrollbar>
  );
}

export default IndonesiaPageScroll;
