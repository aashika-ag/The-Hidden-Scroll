
import { motion, useReducedMotion } from "framer-motion";

export default function SealStamp({
  text = "APPROVED",
  subtext = "",
  className = "",
  delay = 0.2,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`verdict-stamp ${className}`}
      initial={reduceMotion ? false : { scale: 2.5, rotate: -28, opacity: 0 }}
      animate={{ scale: 1, rotate: -12, opacity: 1 }}
      transition={{
        delay: reduceMotion ? 0 : delay,
        type: "spring",
        stiffness: 420,
        damping: 16,
      }}
      role="status"
      aria-label={`${text} ${subtext}`}
    >
      <span>{text}</span>
      {subtext && <small>{subtext}</small>}
    </motion.div>
  );
}
