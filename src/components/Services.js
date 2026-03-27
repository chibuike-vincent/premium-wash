import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { servicesLaundry, servicesIndustrial } from "../data/siteContent";
import { MotionSection } from "./MotionSection";

function ServiceColumn({ title, items }) {
  const [openId, setOpenId] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="services__column">
      <h3 className="services__column-title">{title}</h3>
      <ul className="services__accordion">
        {items.map((item, index) => {
          const isOpen = openId === index;
          const panelId = `panel-${title}-${index}`;
          const buttonId = `heading-${title}-${index}`;
          return (
            <li key={item.title} className="services__item">
              <h4 className="services__item-heading">
                <button
                  type="button"
                  id={buttonId}
                  className="services__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? -1 : index)}
                >
                  <span>{item.title}</span>
                  <motion.span
                    className="services__chevron"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.25 }}
                  >
                    <HiChevronDown size={22} aria-hidden />
                  </motion.span>
                </button>
              </h4>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="services__panel"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={reduce ? { height: "auto", opacity: 1 } : { height: "auto", opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{item.body}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <MotionSection className="section section--soft services" id="services">
      <div className="container">
        <h2 className="section__title">Our services</h2>
        <p className="section__subtitle">
          From everyday laundry to large-scale facility cleaning, we combine modern methods with
          careful attention to every detail.
        </p>
        <div className="services__grid">
          <ServiceColumn title="Laundry &amp; dry cleaning" items={servicesLaundry} />
          <ServiceColumn title="Industrial cleaning" items={servicesIndustrial} />
        </div>
      </div>
    </MotionSection>
  );
}
