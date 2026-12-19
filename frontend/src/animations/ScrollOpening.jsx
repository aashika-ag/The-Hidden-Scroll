
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const styles = `
.scroll-stage {
  width: 100%;
  position: relative;
  padding: 24px 0;
  perspective: 1400px;
}
.scroll-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 17px 22px;
  border: 1px solid #d9c4a5;
  background: #f3e8d4;
  color: #6f2028;
  font: inherit;
  cursor: pointer;
  letter-spacing: 1.5px;
  transition: background .25s ease;
}
.scroll-trigger:hover { background: #ead9bd; }
.scroll-unroll {
  position: relative;
  width: 100%;
  overflow: hidden;
  transform-style: preserve-3d;
  filter: drop-shadow(0 16px 18px rgba(45, 27, 17, .19));
}
.scroll-paper {
  position: relative;
  min-height: 180px;
  margin: 0 17px;
  padding: 38px clamp(22px, 5vw, 64px);
  color: #382a20;
  background:
    radial-gradient(ellipse at 12% 15%, rgba(255,255,255,.7), transparent 45%),
    radial-gradient(ellipse at 90% 85%, rgba(147,102,57,.13), transparent 45%),
    linear-gradient(105deg, #e8d5b5, #f8edda 22%, #f5e8d0 75%, #dfc69f);
  border-top: 1px solid rgba(119, 79, 43, .35);
  border-bottom: 1px solid rgba(119, 79, 43, .35);
  box-shadow: inset 0 7px 12px rgba(89, 57, 28, .12),
              inset 0 -8px 12px rgba(89, 57, 28, .12);
}
.scroll-paper::before,
.scroll-paper::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 13px;
  pointer-events: none;
}
.scroll-paper::before {
  left: 0;
  background: linear-gradient(90deg, rgba(90,54,24,.2), transparent);
}
.scroll-paper::after {
  right: 0;
  background: linear-gradient(270deg, rgba(90,54,24,.2), transparent);
}
.scroll-roller {
  position: absolute;
  z-index: 3;
  top: -7px;
  bottom: -7px;
  width: 27px;
  border-radius: 14px;
  background: linear-gradient(90deg, #4b2919, #9b6638 20%, #d0a16b 43%, #87532d 70%, #452517);
  box-shadow: 2px 5px 9px rgba(34, 19, 12, .3),
              inset 2px 0 3px rgba(255,255,255,.35),
              inset -3px 0 5px rgba(0,0,0,.3);
}
.scroll-roller.left { left: 0; }
.scroll-roller.right { right: 0; }
.scroll-end-cap {
  position: absolute;
  left: -4px;
  right: -4px;
  height: 13px;
  border-radius: 50%;
  background: linear-gradient(90deg, #55301c, #c18b55, #684027);
  box-shadow: 0 2px 5px rgba(0,0,0,.25);
}
.scroll-end-cap.top { top: -4px; }
.scroll-end-cap.bottom { bottom: -4px; }
.scroll-content {
  position: relative;
  z-index: 1;
}
.scroll-content h2 {
  font-family: Georgia, serif;
  font-weight: 500;
  color: #68232a;
  margin: 0 0 15px;
}
.scroll-content p {
  line-height: 1.8;
}
.scroll-content img {
  max-width: 100%;
  height: auto;
}
.scroll-close {
  display: block;
  margin: 18px auto 0;
  padding: 10px 20px;
  border: 1px solid #a77c50;
  background: transparent;
  color: #6f2028;
  cursor: pointer;
  letter-spacing: 1px;
}
.scroll-close:hover { background: rgba(255,255,255,.35); }
@media (prefers-reduced-motion: reduce) {
  .scroll-stage *, .scroll-stage *::before, .scroll-stage *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
`;

export default function ScrollOpening({
  children,
  title = "Open the scroll",
  closeLabel = "ROLL UP",
  defaultOpen = false,
  alwaysOpen = false,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen || alwaysOpen);

  return (
    <section className={`scroll-stage ${className}`}>
      <style>{styles}</style>

      {!isOpen && !alwaysOpen && (
        <button
          className="scroll-trigger"
          onClick={() => setIsOpen(true)}
          aria-expanded="false"
        >
          <span>✦</span>
          {title}
          <span>✦</span>
        </button>
      )}

      <AnimatePresence initial={alwaysOpen}>
        {isOpen && (
          <motion.div
            className="scroll-unroll"
            initial={{ height: 0, opacity: 0.5 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.45 },
            }}
          >
            <motion.div
              className="scroll-paper"
              initial={{ scaleX: 0.015, rotateX: 8 }}
              animate={{ scaleX: 1, rotateX: 0 }}
              exit={{ scaleX: 0.015, rotateX: 8 }}
              style={{ transformOrigin: alwaysOpen ? "left center" : "center" }}
              transition={{
                duration: 1.3,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                className="scroll-roller left"
                initial={{ x: "50%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "50%", opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              >
                <span className="scroll-end-cap top" />
                <span className="scroll-end-cap bottom" />
              </motion.div>

              <motion.div
                className="scroll-roller right"
                initial={{ x: "-50%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-50%", opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              >
                <span className="scroll-end-cap top" />
                <span className="scroll-end-cap bottom" />
              </motion.div>

              <motion.div
                className="scroll-content"
                initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.75, duration: 0.65 }}
              >
                {children}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && !alwaysOpen && (
        <button className="scroll-close" onClick={() => setIsOpen(false)}>
          {closeLabel}
        </button>
      )}
    </section>
  );
}
