import { Scrollbar } from "react-scrollbars-custom";

const trackYProps = {
  style: {
    top: 12,
    right: 1,
    bottom: 12,
    width: 8,
    height: "calc(100% - 24px)",
    borderRadius: 999,
    background: "rgba(0, 85, 164, 0.12)",
  },
};

const thumbYProps = {
  style: {
    borderRadius: 999,
    background: "var(--france-blue)",
  },
};

function FrancePageScroll({ children }) {
  return (
    <div className="france-page-shell">
      <Scrollbar
        className="france-page"
        style={{ width: "100%" }}
        noScrollX
        permanentTrackY
        scrollerProps={{ className: "france-page-scroller" }}
        trackYProps={trackYProps}
        thumbYProps={thumbYProps}
      >
        {children}
      </Scrollbar>
    </div>
  );
}

export default FrancePageScroll;
