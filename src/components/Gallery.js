import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiX } from "react-icons/hi";
import { galleryImages } from "../data/siteContent";
import { MotionSection } from "./MotionSection";

export function Gallery() {
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    if (active) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

  return (
    <MotionSection className="section gallery" id="gallery">
      <div className="container">
        <h2 className="section__title">Our work</h2>
        <p className="section__subtitle">
          Real results: packaging, commercial spaces, industrial jobs, and meticulous care.
        </p>
        <ul className="gallery__grid">
          {galleryImages.map((item, i) => (
            <li key={item.src}>
              <motion.button
                type="button"
                className="gallery__thumb"
                onClick={() => setActive(item)}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: reduce ? 0 : 0.4,
                  delay: reduce ? 0 : Math.min(i * 0.04, 0.4),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reduce ? undefined : { scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.99 }}
              >
                <span className="gallery__thumb-inner">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={item.rotate ? "gallery__img--rotate" : ""}
                    loading="lazy"
                  />
                </span>
              </motion.button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="gallery__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={close}
          >
            <motion.div
              className="gallery__lightbox-inner"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="gallery__close" onClick={close} aria-label="Close">
                <HiX size={28} />
              </button>
              <img
                src={active.src}
                alt={active.alt}
                className={active.rotate ? "gallery__lightbox-img--rotate" : ""}
              />
              <p className="gallery__caption">{active.alt}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionSection>
  );
}
