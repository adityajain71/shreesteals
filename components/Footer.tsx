import Link from "next/link";
import { siteConfig, services } from "@/lib/data";

const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand-name">SHREE STEEL PROCESSORS</div>
          <p className="footer-brand-desc">
            {siteConfig.tagline} — A trusted partner in precision steel fabrication, PEB manufacturing, and industrial structural solutions across India.
          </p>
          <div className="footer-social">
            <a href={siteConfig.social.linkedin} className="footer-social-btn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="footer-social-btn" aria-label="Email">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a href={siteConfig.social.instagram} className="footer-social-btn" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined">hub</span>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <div className="footer-col-heading">Services</div>
          <ul className="footer-link-list">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="footer-link">{s.shortTitle}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="footer-link" style={{ color: "#a6c8ff" }}>View All →</Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <div className="footer-col-heading">Quick Links</div>
          <ul className="footer-link-list">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="footer-link">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-heading">Contact</div>
          <p className="footer-contact-text">
            {siteConfig.address.line1}<br />
            {siteConfig.address.line2}<br />
            {siteConfig.address.state}<br />
            T: {siteConfig.phone}<br />
            E: {siteConfig.email}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()} Shree Steel Processors. All rights reserved. {siteConfig.tagline}
        </p>
        <div className="footer-bottom-links">
          <Link href="/industries" className="footer-bottom-link">Industries</Link>
          <Link href="/services" className="footer-bottom-link">Services</Link>
          <Link href="/contact" className="footer-bottom-link">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
