import { useEffect, useRef } from "react";

const LEAF_COLORS = [
  "#f4c430", // bright ginkgo gold
  "#e8a81c", // deep golden yellow
  "#f7d768", // sunlit pale gold
  "#d98218", // warm amber
  "#c95b1e", // subtle autumn maple accent
];

function createLeaf(width, height, startAnywhere = false) {
  const size = 9 + Math.random() * 11;
  return {
    x: Math.random() * width,
    y: startAnywhere ? Math.random() * height : -size - Math.random() * height * 0.35,
    size,
    speedY: 0.45 + Math.random() * 0.75,
    speedX: (Math.random() - 0.35) * 0.55,
    swayAmp: 0.4 + Math.random() * 0.9,
    swayFreq: 0.008 + Math.random() * 0.012,
    swayOffset: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    tilt: Math.random() * Math.PI * 2,
    tiltSpeed: 0.015 + Math.random() * 0.02,
    opacity: 0.45 + Math.random() * 0.45,
    color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
    type: Math.random() < 0.72 ? "ginkgo" : "maple",
  };
}

function drawGinkgoLeaf(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.65);
  ctx.lineTo(0, size * 0.15);
  ctx.bezierCurveTo(
    -size * 0.25,
    -size * 0.05,
    -size * 0.95,
    -size * 0.25,
    -size * 0.65,
    -size * 0.72,
  );
  ctx.quadraticCurveTo(-size * 0.18, -size * 0.92, 0, -size * 0.58);
  ctx.quadraticCurveTo(size * 0.18, -size * 0.92, size * 0.65, -size * 0.72);
  ctx.bezierCurveTo(
    size * 0.95,
    -size * 0.25,
    size * 0.25,
    -size * 0.05,
    0,
    size * 0.15,
  );
  ctx.closePath();
  ctx.fill();
}

function drawMapleLeaf(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.62);
  ctx.lineTo(-size * 0.12, size * 0.22);
  ctx.lineTo(-size * 0.62, size * 0.18);
  ctx.lineTo(-size * 0.42, -size * 0.12);
  ctx.lineTo(-size * 0.72, -size * 0.34);
  ctx.lineTo(-size * 0.28, -size * 0.42);
  ctx.lineTo(0, -size * 0.85);
  ctx.lineTo(size * 0.28, -size * 0.42);
  ctx.lineTo(size * 0.72, -size * 0.34);
  ctx.lineTo(size * 0.42, -size * 0.12);
  ctx.lineTo(size * 0.62, size * 0.18);
  ctx.lineTo(size * 0.12, size * 0.22);
  ctx.closePath();
  ctx.fill();
}

function KoreaAutumnLeaves({ active = true, count = 42 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let tick = 0;
    let leaves = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (leaves.length === 0) {
        leaves = Array.from({ length: count }, () =>
          createLeaf(width, height, true),
        );
      }
    };

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < leaves.length; i += 1) {
        const leaf = leaves[i];
        leaf.y += leaf.speedY;
        leaf.x +=
          leaf.speedX +
          Math.sin(tick * leaf.swayFreq + leaf.swayOffset) * leaf.swayAmp;
        leaf.angle += leaf.spin;
        leaf.tilt += leaf.tiltSpeed;

        if (leaf.y > height + leaf.size * 2) {
          leaves[i] = createLeaf(width, height, false);
          continue;
        }
        if (leaf.x > width + leaf.size * 2) leaf.x = -leaf.size * 2;
        if (leaf.x < -leaf.size * 2) leaf.x = width + leaf.size * 2;

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.angle);
        ctx.scale(1, Math.cos(leaf.tilt) * 0.55 + 0.45);
        ctx.globalAlpha = leaf.opacity;
        ctx.fillStyle = leaf.color;

        if (leaf.type === "ginkgo") {
          drawGinkgoLeaf(ctx, leaf.size);
        } else {
          drawMapleLeaf(ctx, leaf.size);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [active, count]);

  return (
    <canvas
      ref={canvasRef}
      className="korea-autumn-canvas"
      aria-hidden="true"
    />
  );
}

export default KoreaAutumnLeaves;
