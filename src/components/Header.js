import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { brand, contact } from "../data/siteContent";

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const logoSrc = `${process.env.PUBLIC_URL}/images/logo.png`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const primaryTel = `tel:+234${contact.phones[0].slice(1)}`;

  return (
    <motion.header
      className="app-header"
      initial={false}
      animate={{
        boxShadow: scrolled ? "var(--shadow-soft)" : "0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ duration: reduce ? 0 : 0.25 }}
    >
      <div className="app-header__inner">
        <a href="#top" className="app-header__brand" onClick={() => setOpen(false)}>
          <img src={logoSrc} alt="" width={44} height={44} className="app-header__logo" />
          <span className="app-header__name">{brand.name}</span>
        </a>
        <nav className="app-header__nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="app-header__link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="app-header__actions">
          <a href={primaryTel} className="btn btn--primary app-header__cta">
            Call now
          </a>
          <button
            type="button"
            className="app-header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiX size={28} aria-hidden /> : <HiOutlineMenuAlt3 size={28} aria-hidden />}
            <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            className="app-header__drawer"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1, height: "auto" } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="app-header__drawer-nav" aria-label="Mobile">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="app-header__drawer-link"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href={primaryTel} className="btn btn--primary app-header__drawer-cta">
                Call now
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
