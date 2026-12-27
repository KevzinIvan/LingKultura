import { Scrollbar } from "react-scrollbars-custom";

const trackYProps = {
  style: {
    top: 12,
    right: 1,
    bottom: 12,
    width: 8,
    height: "calc(100% - 24px)",
    borderRadius: 999,
    background: "rgba(0, 151, 57, 0.12)",
  },
};

const thumbYProps = {
  style: {
    borderRadius: 999,
    background: "var(--brazil-green)",
  },
};

function BrazilPageScroll({ children }) {
  return (
    <div className="brazil-page-shell">
      <Scrollbar
        className="brazil-page"
        style={{ width: "100%" }}
        noScrollX
        permanentTrackY
        scrollerProps={{ className: "brazil-page-scroller" }}
        trackYProps={trackYProps}
        thumbYProps={thumbYProps}
      >
        {children}
      </Scrollbar>
    </div>
  );
}

export default BrazilPageScroll;
