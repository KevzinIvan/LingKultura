import { Scrollbar } from "react-scrollbars-custom";
import "../../styles/korea/korea-scrollbar.css";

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
    background: "#1b4d8e",
  },
};

function KoreaPageScroll({ children }) {
  return (
    <Scrollbar
      className="korea-page"
      style={{ width: "100%", height: "100dvh" }}
      noScrollX
      permanentTrackY
      scrollerProps={{ className: "korea-page-scroller" }}
      trackYProps={trackYProps}
      thumbYProps={thumbYProps}
    >
      {children}
    </Scrollbar>
  );
}

export default KoreaPageScroll;
