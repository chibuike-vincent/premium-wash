import { FaEnvelope, FaFacebook, FaInstagram, FaPhone } from "react-icons/fa";
import { brand, contact, social } from "../data/siteContent";

function telHref(phone) {
  return `tel:+234${phone.slice(1)}`;
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div className="footer__brand">
          <h2 className="footer__title">Get in touch</h2>
          <p className="footer__tagline">{brand.tagline}</p>
        </div>
        <ul className="footer__contacts">
          <li>
            <a href={`mailto:${contact.email}`} className="footer__link">
              <FaEnvelope className="footer__icon" aria-hidden />
              <span>{contact.email}</span>
            </a>
          </li>
          {contact.phones.map((phone) => (
            <li key={phone}>
              <a href={telHref(phone)} className="footer__link">
                <FaPhone className="footer__icon" aria-hidden />
                <span>{phone}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="footer__social">
          <a
            href={social.facebook.href}
            className="footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="footer__icon" aria-hidden />
            <span>
              {social.facebook.label}: {social.facebook.handle}
            </span>
          </a>
          <a
            href={social.instagram.href}
            className="footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="footer__icon" aria-hidden />
            <span>
              {social.instagram.label}: @{social.instagram.handle}
            </span>
          </a>
        </div>
        <p className="footer__note">{contact.areaNote}</p>
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
