import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import RaindropFX from "raindrop-fx";
import IndonesiaNavbar from "./IndonesiaNavbar";
import heroImage from "../../assets/Indonesia/hero-mount-bromo.webp";
import "../../styles/indonesia/Indonesia-summary.css";

const facts = ["capitalCity", "language", "region", "majorIslands"];
let sharedRainCanvas;
let sharedRainRenderer;

function IndonesiaSummary() {
  const summaryRef = useRef(null);
  const canvasHostRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    const canvasHost = canvasHostRef.current;
    const summary = summaryRef.current;
    if (!canvasHost || !summary) return undefined;

    if (!sharedRainCanvas) {
      sharedRainCanvas = document.createElement("canvas");
      sharedRainCanvas.className = "indonesia-rain-canvas";
      sharedRainCanvas.setAttribute("aria-hidden", "true");
    }

    const canvas = sharedRainCanvas;
    canvasHost.appendChild(canvas);
    canvas.hidden = false;
    delete canvas.dataset.ready;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || typeof window.WebGL2RenderingContext === "undefined") {
      canvas.hidden = true;
      return undefined;
    }

    let disposed = false;
    let effect;
    let resizeObserver;
    let resizeHandler;
    let initFrame;
    let readyFrame;

    const initialize = async () => {
      if (disposed) return;

      const background = new Image();
      background.src = heroImage;
      try {
        await background.decode();
      } catch (error) {
        if (!disposed) {
          console.error("Unable to load the Indonesia hero image.", error);
          canvas.hidden = true;
        }
        return;
      }

      if (disposed) return;

      const webgl = canvas.getContext("webgl2");
      if (!webgl) {
        canvas.hidden = true;
        return;
      }

      let backgroundReady = false;
      let appliedWidth = canvas.width;
      let appliedHeight = canvas.height;
      const resize = () => {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const { width, height } = canvas.getBoundingClientRect();
        const canvasWidth = Math.max(1, Math.round(width * pixelRatio));
        const canvasHeight = Math.max(1, Math.round(height * pixelRatio));

        if (!effect) {
          canvas.width = canvasWidth;
          canvas.height = canvasHeight;
          if (sharedRainRenderer) {
            sharedRainRenderer.setSize(canvasWidth, canvasHeight);
            sharedRainRenderer.use();
          }
          appliedWidth = canvasWidth;
          appliedHeight = canvasHeight;
          return;
        }

        if (
          !backgroundReady ||
          (canvasWidth === appliedWidth && canvasHeight === appliedHeight)
        ) {
          return;
        }

        effect.resize(canvasWidth, canvasHeight);
        appliedWidth = canvasWidth;
        appliedHeight = canvasHeight;
      };

      resize();

      try {
        effect = new RaindropFX({
          canvas,
          background,
          backgroundBlurSteps: 1,
          spawnInterval: [0.08, 0.16],
          spawnSize: [36, 74],
          spawnLimit: 280,
          dropletsPerSeconds: 160,
          dropletSize: [16, 34],
          mist: false,
          refractBase: 0.48,
          refractScale: 0.72,
          raindropSpecularLight: [0.16, 0.16, 0.16],
        });
        sharedRainRenderer = effect.renderer.renderer;
        sharedRainRenderer.use();
      } catch (error) {
        console.error("Unable to initialize the Indonesia glass effect.", error);
        canvas.hidden = true;
        return;
      }

      resizeHandler = resize;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
      }
      window.addEventListener("resize", resize);

      const startEffect = async () => {
        try {
          await effect.start();
          if (disposed) {
            effect.stop();
            return;
          }
          backgroundReady = true;
          resize();
          readyFrame = window.requestAnimationFrame(() => {
            if (!disposed) {
              canvas.dataset.ready = "true";
            }
          });
        } catch (error) {
          if (!disposed) {
            console.error("Unable to start the Indonesia glass effect.", error);
            canvas.hidden = true;
          }
          effect.stop();
        }
      };

      void startEffect();
    };

    initFrame = window.requestAnimationFrame(initialize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(initFrame);
      window.cancelAnimationFrame(readyFrame);
      resizeObserver?.disconnect();
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }
      effect?.stop();
      canvas.remove();
    };
  }, []);

  return (
    <section
      className="indonesia-summary"
      id="indonesia-top"
      ref={summaryRef}
      style={{ "--indonesia-hero-image": `url("${heroImage}")` }}
    >
      <div
        className="indonesia-rain-canvas-host"
        ref={canvasHostRef}
        aria-hidden="true"
      />
      <IndonesiaNavbar />

      <div className="indonesia-summary-inner">
        <header className="indonesia-intro">
          <p className="indonesia-kicker">{t("indonesia.eyebrow")}</p>
          <h1>
            {t("indonesia.title")}
            <span>.</span>
          </h1>
          <p className="indonesia-lead">{t("indonesia.intro")}</p>
        </header>

        <dl className="indonesia-facts">
          {facts.map((fact) => (
            <div key={fact}>
              <dt>{t(`indonesia.facts.${fact}.label`)}</dt>
              <dd>{t(`indonesia.facts.${fact}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default IndonesiaSummary;
