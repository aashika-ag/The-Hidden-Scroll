
import { motion, useReducedMotion } from "framer-motion";

export default function FallingPetals({ count = 24, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  const petals = Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${(index * 37 + 11) % 100}%`,
    delay: (index % 9) * 0.8,
    duration: 9 + (index % 7) * 1.8,
    drift: ((index % 5) - 2) * 65,
    rotation: 360 + index * 45,
    size: 9 + (index % 5) * 3,
  }));

  return (
    <div className={`falling-petals ${className}`} aria-hidden="true">
      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          className="falling-petal"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 0.7,
          }}
          initial={{ y: "-8vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, petal.drift, -petal.drift, 0],
            rotate: petal.rotation,
            opacity: [0, 0.85, 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
