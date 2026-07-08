import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Shree Steel Processors for steel fabrication enquiries, PEB quotes, and project consultations. Located in Pune, Maharashtra — serving clients across India.",
};

export default function ContactPage() {
  return (
    <>
      {/* ── Hero Header ──────────────────────────────────────────── */}
      <header className="contact-hero">
        <h1 className="t-display" style={{ textTransform: "uppercase", marginBottom: "16px" }}>
          Get in Touch.
        </h1>
        <p className="t-body-lg" style={{ color: "#444748", maxWidth: "640px" }}>
          Ready to discuss your project? Our engineering team provides detailed technical consultations and competitive quotes for all steel fabrication requirements.
        </p>
      </header>

      <ContactClient />
    </>
  );
}
