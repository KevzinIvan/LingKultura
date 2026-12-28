import { useEffect } from "react";

const AUTO_ADVANCE_INTERVAL_MS = 5000;

function useAutoAdvanceCarousel({
  carouselRef,
  itemCount,
  activeIndex,
  setActiveIndex,
  advanceTrack = false,
}) {
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || itemCount < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let isIntersecting = false;
    let intervalId;

    const updateInterval = () => {
      const isFocused = carousel.contains(document.activeElement);
      const shouldRun =
        isIntersecting && !document.hidden && !isFocused;

      if (shouldRun && intervalId === undefined) {
        intervalId = window.setInterval(() => {
          const nextIndex = (activeIndex + 1) % itemCount;
          if (advanceTrack && carousel.clientWidth > 0) {
            carousel.scrollTo({
              left: nextIndex * carousel.clientWidth,
              behavior: "smooth",
            });
          } else {
            setActiveIndex(nextIndex);
          }
        }, AUTO_ADVANCE_INTERVAL_MS);
      } else if (!shouldRun && intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            isIntersecting = entry.isIntersecting;
            updateInterval();
          })
        : null;

    if (observer) {
      observer.observe(carousel);
    } else {
      isIntersecting = true;
    }

    carousel.addEventListener("focusin", updateInterval);
    carousel.addEventListener("focusout", updateInterval);
    document.addEventListener("visibilitychange", updateInterval);
    updateInterval();

    return () => {
      observer?.disconnect();
      carousel.removeEventListener("focusin", updateInterval);
      carousel.removeEventListener("focusout", updateInterval);
      document.removeEventListener("visibilitychange", updateInterval);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [activeIndex, advanceTrack, carouselRef, itemCount, setActiveIndex]);
}

export default useAutoAdvanceCarousel;
