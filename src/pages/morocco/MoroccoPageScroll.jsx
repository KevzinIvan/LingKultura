import { Scrollbar } from "react-scrollbars-custom";

const trackYProps = {
  style: {
    top: 12,
    right: 1,
    bottom: 12,
    width: 8,
    height: "calc(100% - 24px)",
    borderRadius: 999,
    background: "rgba(193, 39, 45, 0.12)",
  },
};

const thumbYProps = {
  style: {
    borderRadius: 999,
    background: "var(--morocco-green)",
  },
};

function MoroccoPageScroll({ children, language, direction }) {
  return (
    <div className="morocco-page-shell" lang={language} dir={direction}>
      <Scrollbar
        className="morocco-page"
        style={{ width: "100%" }}
        noScrollX
        permanentTrackY
        scrollerProps={{ className: "morocco-page-scroller" }}
        trackYProps={trackYProps}
        thumbYProps={thumbYProps}
      >
        {children}
      </Scrollbar>
    </div>
  );
}

export default MoroccoPageScroll;
