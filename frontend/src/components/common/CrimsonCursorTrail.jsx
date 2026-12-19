import { useEffect, useRef } from "react";

/** Small crimson sparks and a brief brush stroke on fine-pointer devices. */
export default function CrimsonCursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canvas || !context || !finePointer || reduceMotion) return undefined;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const points = [];
    const bubbles = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastSpawn = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const handlePointer = (event) => {
      const now = performance.now();
      points.push({ x: event.clientX, y: event.clientY, at: now });
      if (now - lastSpawn > 24) {
        bubbles.push({
          x: event.clientX + (Math.random() - .5) * 7,
          y: event.clientY + (Math.random() - .5) * 7,
          vx: (Math.random() - .5) * .45,
          vy: (Math.random() - .5) * .45 - .08,
          radius: Math.random() * 2.2 + 1,
          life: 1,
        });
        lastSpawn = now;
      }
    };

    const draw = (now) => {
      context.clearRect(0, 0, width, height);
      while (points.length && now - points[0].at > 260) points.shift();

      if (points.length > 1) {
        context.lineCap = "round";
        context.lineJoin = "round";
        for (let i = 1; i < points.length; i += 1) {
          const age = now - points[i].at;
          const alpha = Math.max(0, 1 - age / 260) * .3;
          context.beginPath();
          context.moveTo(points[i - 1].x, points[i - 1].y);
          context.lineTo(points[i].x, points[i].y);
          context.strokeStyle = `rgba(203, 45, 57, ${alpha})`;
          context.lineWidth = Math.max(.5, 2.2 * (1 - age / 300));
          context.shadowColor = "rgba(210, 48, 59, .42)";
          context.shadowBlur = 7;
          context.stroke();
        }
      }

      context.shadowBlur = 9;
      context.shadowColor = "rgba(215, 55, 64, .55)";
      for (let i = bubbles.length - 1; i >= 0; i -= 1) {
        const bubble = bubbles[i];
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;
        bubble.life -= .018;
        if (bubble.life <= 0) {
          bubbles.splice(i, 1);
          continue;
        }
        context.beginPath();
        context.arc(bubble.x, bubble.y, bubble.radius * (.65 + (1 - bubble.life) * .35), 0, Math.PI * 2);
        context.fillStyle = `rgba(190, 37, 50, ${bubble.life * .28})`;
        context.fill();
        context.strokeStyle = `rgba(231, 89, 83, ${bubble.life * .34})`;
        context.lineWidth = .7;
        context.stroke();
      }
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="crimson-cursor-trail" aria-hidden="true" />;
}
