import { Scrollbar } from "react-scrollbars-custom";
import "../../styles/china/china-scrollbar.css";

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
    background: "#b07d12",
  },
};

function ChinaPageScroll({ children }) {
  return (
    <Scrollbar
      className="china-page"
      style={{ width: "100%", height: "100dvh" }}
      noScrollX
      permanentTrackY
      scrollerProps={{ className: "china-page-scroller" }}
      trackYProps={trackYProps}
      thumbYProps={thumbYProps}
    >
      {children}
    </Scrollbar>
  );
}

export default ChinaPageScroll;
