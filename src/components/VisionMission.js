import { motion, useReducedMotion } from "framer-motion";
import { vision, mission } from "../data/siteContent";
import { MotionSection } from "./MotionSection";

export function VisionMission() {
  const reduce = useReducedMotion();

  return (
    <MotionSection className="section section--soft vision-mission" id="vision">
      <div className="container">
        <h2 className="section__title">Who we are</h2>
        <p className="section__subtitle">
          Our vision and mission guide every load of laundry and every facility we clean.
        </p>
        <div className="vision-mission__grid">
          {[
            { title: "Vision", body: vision },
            { title: "Mission", body: mission },
          ].map((card, i) => (
            <motion.article
              key={card.title}
              className="card vision-mission__card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: reduce ? 0 : 0.5,
                delay: reduce ? 0 : i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.2 } }}
            >
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
