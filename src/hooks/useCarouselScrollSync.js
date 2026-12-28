import { useEffect } from "react";

function useCarouselScrollSync(carouselRef, setActiveIndex) {
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let fallbackTimeoutId;

    const updateActiveIndex = () => {
      if (fallbackTimeoutId !== undefined) {
        window.clearTimeout(fallbackTimeoutId);
        fallbackTimeoutId = undefined;
      }

      if (!carousel.clientWidth) return;

      const nextIndex = Math.round(
        carousel.scrollLeft / carousel.clientWidth,
      );
      setActiveIndex((current) =>
        current === nextIndex ? current : nextIndex,
      );
    };

    const handleScroll = () => {
      if (fallbackTimeoutId !== undefined) {
        window.clearTimeout(fallbackTimeoutId);
      }
      fallbackTimeoutId = window.setTimeout(updateActiveIndex, 180);
    };

    carousel.addEventListener("scroll", handleScroll, { passive: true });
    carousel.addEventListener("scrollend", updateActiveIndex);

    return () => {
      carousel.removeEventListener("scroll", handleScroll);
      carousel.removeEventListener("scrollend", updateActiveIndex);
      if (fallbackTimeoutId !== undefined) {
        window.clearTimeout(fallbackTimeoutId);
      }
    };
  }, [carouselRef, setActiveIndex]);
}

export default useCarouselScrollSync;
