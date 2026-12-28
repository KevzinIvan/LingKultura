import { Scrollbar } from "react-scrollbars-custom";

const trackYProps = {
  style: {
    top: 12,
    right: 1,
    bottom: 12,
    width: 8,
    height: "calc(100% - 24px)",
    borderRadius: 999,
    background: "rgba(14, 63, 91, 0.12)",
  },
};

const thumbYProps = {
  style: {
    borderRadius: 999,
    background: "var(--australia-accent)",
  },
};

function AustraliaPageScroll({ children }) {
  return (
    <div className="australia-page-shell">
      <Scrollbar
        className="australia-page"
        style={{ width: "100%" }}
        noScrollX
        permanentTrackY
        scrollerProps={{ className: "australia-page-scroller" }}
        trackYProps={trackYProps}
        thumbYProps={thumbYProps}
      >
        {children}
      </Scrollbar>
    </div>
  );
}

export default AustraliaPageScroll;
