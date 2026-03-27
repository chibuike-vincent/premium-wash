import { motion, useReducedMotion } from "framer-motion";
import { HiSparkles } from "react-icons/hi";
import { FaTruck, FaBoxOpen, FaShieldAlt } from "react-icons/fa";
import { brand, contact, heroImage } from "../data/siteContent";

const floatCards = [
  {
    key: "delivery",
    icon: FaTruck,
    title: "Pick-up & delivery",
    subtitle: "We come to you in Abuja",
    className: "hero__float--tl",
    delay: 0,
  },
  {
    key: "packaging",
    icon: FaBoxOpen,
    title: "Top-notch packaging",
    subtitle: "Garments returned pristine",
    className: "hero__float--tr",
    delay: 0.4,
  },
  {
    key: "trust",
    icon: FaShieldAlt,
    title: "Trusted cleaning",
    subtitle: "Homes, offices & industry",
    className: "hero__float--br",
    delay: 0.8,
  },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__glow" aria-hidden />
      <div className="hero__inner">
        <div className="hero__grid">
          <div className="hero__copy">
            <motion.div
              className="hero__pill-badge"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <HiSparkles className="hero__pill-icon" aria-hidden />
              <span>{brand.tagline}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="hero__title"
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.08 }}
            >
              <span className="hero__title-line hero__title-line--light">Premium laundry.</span>
              <span className="hero__title-line hero__title-line--accent">Delivered to your door.</span>
            </motion.h1>

            <motion.p
              className="hero__lead"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.16 }}
            >
              Modern techniques, careful garment care, and thorough facility cleaning—so your
              wardrobe and your spaces stay fresh, safe, and spotless.
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.24 }}
            >
              <a
                href={`tel:+234${contact.phones[0].slice(1)}`}
                className="btn btn--hero-primary btn--lg"
              >
                Book a pickup
              </a>
              <a href="#services" className="btn btn--hero-outline btn--lg">
                Explore services
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero__visual"
            initial={reduce ? false : { opacity: 0, x: 36 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {floatCards.map(({ key, icon: Icon, title, subtitle, className, delay }) => (
              <motion.div
                key={key}
                className={`hero__float ${className}`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 + delay, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="hero__float-inner"
                  animate={reduce ? { y: 0 } : { y: [0, -8, 0] }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          repeat: Infinity,
                          duration: 4.2 + delay * 0.35,
                          ease: "easeInOut",
                          delay: 0.35 + delay * 0.2,
                        }
                  }
                >
                  <span className="hero__float-icon" aria-hidden>
                    <Icon />
                  </span>
                  <span className="hero__float-text">
                    <strong>{title}</strong>
                    <span>{subtitle}</span>
                  </span>
                </motion.div>
              </motion.div>
            ))}

            <div className="hero__image-wrap">
              <img src={heroImage} alt="Premium Wash professionals at work in a modern space" />
              <div className="hero__glass" role="status">
                <p className="hero__glass-title">Free pick-up &amp; delivery</p>
                <p className="hero__glass-meta">{contact.areaNote}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
