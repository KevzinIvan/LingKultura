import { Scrollbar } from "react-scrollbars-custom";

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
    background: "#284968",
  },
};

function AmericaPageScroll({ children }) {
  return (
    <div className="america-page-shell">
      <Scrollbar
        className="america-page"
        style={{ width: "100%" }}
        noScrollX
        permanentTrackY
        scrollerProps={{ className: "america-page-scroller" }}
        trackYProps={trackYProps}
        thumbYProps={thumbYProps}
      >
        {children}
      </Scrollbar>
    </div>
  );
}

export default AmericaPageScroll;
