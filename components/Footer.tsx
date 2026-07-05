import Link from "next/link";

const socialIcons = ["public", "alternate_email", "hub"];
const footerLinks = ["Privacy Policy", "Terms of Service", "Site Map", "Careers"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand-name">STEELFORCE PEB</div>
          <p className="footer-brand-desc">
            SteelForce Fabrication is a leader in precision-engineered pre-engineered buildings and heavy industrial structures. We combine decades of experience with cutting-edge technology to deliver excellence in every beam.
          </p>
          <div className="footer-social">
            {socialIcons.map((icon) => (
              <a key={icon} href="#" className="footer-social-btn" aria-label={icon}>
                <span className="material-symbols-outlined">{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <div className="footer-col-heading">Navigation</div>
          <ul className="footer-link-list">
            {footerLinks.map((item) => (
              <li key={item}>
                <a href="#" className="footer-link">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-heading">Contact</div>
          <p className="footer-contact-text">
            Industrial Park, Plot 24-B<br />
            Steel Fabrication Hub, IN 40001<br />
            T: +91 (22) 2345 6789<br />
            E: solutions@steelforcepeb.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © 2024 SteelForce Fabrication. All rights reserved. Precision Engineering for Industrial Excellence.
        </p>
        <div className="footer-bottom-links">
          <Link href="/industries" className="footer-bottom-link">Industries</Link>
          <Link href="/capabilities" className="footer-bottom-link">Capabilities</Link>
          <Link href="/quote" className="footer-bottom-link">Quote</Link>
        </div>
      </div>
    </footer>
  );
}
