
import { motion, useReducedMotion } from "framer-motion";
import { Flower2 } from "lucide-react";

export default function LoadingScreen({ message = "Opening your scroll..." }) {
  const reduceMotion = useReducedMotion();

  return (
    <main className="loading-screen">
      <motion.div
        className="loading-seal"
        animate={reduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <Flower2 size={42} strokeWidth={1.3} />
      </motion.div>

      <h2>THE HIDDEN SCROLL</h2>
      <p>{message}</p>

      <div className="loading-line">
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </main>
  );
}
