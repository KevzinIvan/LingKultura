import { Scrollbar } from "react-scrollbars-custom";
import "../../styles/japan/japan-scrollbar.css";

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
    background: "#ba2636",
  },
};

function JapanPageScroll({ children }) {
  return (
    <Scrollbar
      className="japan-page"
      style={{ width: "100%", height: "100dvh" }}
      noScrollX
      permanentTrackY
      scrollerProps={{ className: "japan-page-scroller" }}
      trackYProps={trackYProps}
      thumbYProps={thumbYProps}
    >
      {children}
    </Scrollbar>
  );
}

export default JapanPageScroll;
