import { useEffect, useRef } from "react";

/** Quiet ambient embers shared by every route. Respects reduced motion and hidden tabs. */
export default function Embers({ count = 30 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const createEmber = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 24,
      radius: Math.random() * 1.45 + 0.55,
      rise: Math.random() * 0.34 + 0.12,
      drift: (Math.random() - 0.5) * 0.24,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.22 + 0.12,
      hue: Math.random() > 0.28 ? "#e4a557" : "#d95838",
    });

    resize();
    const embers = Array.from({ length: count }, () => createEmber());
    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      embers.forEach((ember) => {
        ember.y -= ember.rise;
        ember.x += ember.drift + Math.sin(time / 1700 + ember.phase) * 0.16;
        if (ember.y < -12) Object.assign(ember, createEmber(false), { x: Math.random() * width });
        const shimmer = 0.72 + (Math.sin(time / 620 + ember.phase) + 1) * 0.14;
        context.globalAlpha = ember.alpha * shimmer;
        context.fillStyle = ember.hue;
        context.shadowColor = ember.hue;
        context.shadowBlur = ember.radius * 5;
        context.beginPath();
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    };

    if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    else {
      embers.forEach((ember) => {
        context.globalAlpha = ember.alpha;
        context.fillStyle = ember.hue;
        context.beginPath();
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
    }

    const handleVisibility = () => {
      window.cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = window.requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [count]);

  return <canvas ref={canvasRef} className="ambient-embers" aria-hidden="true" />;
}
