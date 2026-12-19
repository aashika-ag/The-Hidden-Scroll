
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ScrollText } from "lucide-react";
import ScrollOpening from "../../animations/ScrollOpening";

export default function ScrollModal({
  isOpen,
  onClose,
  title = "Project Scroll",
  children,
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="scroll-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose?.();
          }}
        >
          <motion.section
            className="scroll-modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduceMotion ? false : { opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 25, scale: 0.97 }}
            transition={{ duration: 0.3 }}
          >
            <header className="scroll-modal-header">
              <div>
                <ScrollText size={21} />
                <h2>{title}</h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close scroll"
              >
                <X size={21} />
              </button>
            </header>

            <div className="scroll-modal-body">
              <ScrollOpening title="Unroll this scroll">
                {children}
              </ScrollOpening>
            </div>
          </motion.section>

          <style>{`
            .scroll-modal-backdrop {
              position: fixed;
              inset: 0;
              z-index: 2000;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 20px;
              background: rgba(35, 25, 21, .72);
              backdrop-filter: blur(5px);
            }
            .scroll-modal {
              width: min(850px, 100%);
              max-height: 90vh;
              overflow-y: auto;
              background: #f8f1e5;
              border: 1px solid #d6c2a4;
              box-shadow: 0 25px 80px rgba(0,0,0,.3);
            }
            .scroll-modal-header {
              position: sticky;
              top: 0;
              z-index: 5;
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 18px 24px;
              background: #f8f1e5;
              border-bottom: 1px solid #e2d3bd;
            }
            .scroll-modal-header div {
              display: flex;
              align-items: center;
              gap: 12px;
              color: #941f2b;
            }
            .scroll-modal-header h2 {
              margin: 0;
              color: #382a20;
              font: 500 20px Georgia, serif;
            }
            .scroll-modal-header button {
              display: grid;
              place-items: center;
              width: 36px;
              height: 36px;
              border: 1px solid #dfcdb2;
              background: transparent;
              color: #6b4436;
              cursor: pointer;
            }
            .scroll-modal-body { padding: 15px 24px 28px; }
            @media (max-width: 600px) {
              .scroll-modal-backdrop { padding: 8px; }
              .scroll-modal-body { padding: 12px; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
