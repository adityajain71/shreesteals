"use client";

import { useState, useRef } from "react";
import Image from "next/image";

const certBadges = [
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1Z2IKUjrjrzfUQ24V7HaZCdkrrZgVXDEClLRF7Kh_k9HkAw7pyfoW1YLpMlGvbS6RsyFBU36EgotfV1oPp9rpN0TBzb5LewovOP62CA4YUKMVHZeT6YWYA-CN35gYzP2cCQH1uZABhuu_9G-cPb9TNEwyr6FRZc1yByryJOTmLUk6Ijds6lGbDABYLF86Z6yO8SFNBbjAd0YPoftuctNFvPIv3sbkpcSUKtfAQkihddqzDKNgIESE", label: "AISC\nCertified", alt: "AISC badge" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHX7iNiYwJ99JkkLFQ9Qq9sSUfe1Hr38EEbexKrE9QSI9J-kwqKIsR8ePE0fkbefxYSjC1pBDwyfjqKm8hiYJNqsAti_iZVlC470L6WSSog8ptlmbnzzrgGXRFCgf4s7qsOSOliY4vn8lqlbmNzmk5DKIeDVCi2-jrxtNUUksb0C1bwD_Y3sr8oWKpp89wmXe110sA_U3zlr61fFX3cwKOSAak5q9QZjzX50disS-bPqg7l-432zSe", label: "ISO 9001\n2015", alt: "ISO 9001 badge" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAI9KJnp18lg5kY47J8SAHqM1tm3utVBtPHMJx0RnE_7ZkKQDhxjuAOXpbyEvIVp_EHx14iTrNu2DXd3sILPB4Y2DZkVMawbBst8cl9_TX1jDWHmLvfg6j9tzt6xplAd3MAAP2E3x5TAKT2tFSUpj_48JKnWE35hGCVQZ__UAjdwiOvTs0XOA_RBEc1nmj3KAs-0Ni9JeOsHmAs15_EosgkabhJ4tIh2YUKDz9nX3fPuBzmbfwbq-DLf", label: "LEED\nPartner", alt: "LEED badge" },
];

export default function QuotePageClient() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false); setFiles(e.dataTransfer.files);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="quote-page">
      {/* Header */}
      <header className="quote-header">
        <h1 className="t-display" style={{ textTransform: "uppercase", marginBottom: "16px" }}>
          Precision Quotes.<br />Technical Excellence.
        </h1>
        <p className="t-body-lg" style={{ color: "#444748", maxWidth: "640px" }}>
          Ready to engineer your vision into a structural reality? Our estimators and technical engineers provide comprehensive PEB solutions for industrial-scale projects.
        </p>
      </header>

      <div className="quote-cols">
        {/* Left column */}
        <div className="space-y-12">
          {/* Office Info */}
          <div className="quote-info-card">
            <span className="t-label-sm" style={{ textTransform: "uppercase", color: "#385f94", display: "block", marginBottom: "8px" }}>HQ & Engineering Center</span>
            <h2 className="t-headline-sm" style={{ marginBottom: "24px" }}>SteelForce Headquarters</h2>
            <div className="space-y-4">
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <p className="t-body-md">1250 Industrial Way, Suite 400<br />Structural District, Chicago, IL 60601</p>
              </div>
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">call</span>
                <p className="t-body-md">+1 (800) 555-STEEL</p>
              </div>
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">mail</span>
                <p className="t-body-md">engineering@steelforcepeb.com</p>
              </div>
            </div>
            <hr className="contact-divider" />
            <span className="t-label-sm" style={{ textTransform: "uppercase", color: "#385f94", display: "block", marginBottom: "8px" }}>Fabrication Facility</span>
            <h2 className="t-headline-sm" style={{ marginBottom: "16px" }}>Factory & Logistics</h2>
            <div className="quote-contact-item">
              <span className="material-symbols-outlined">precision_manufacturing</span>
              <p className="t-body-md">88 Forge Road, Industrial Park East<br />Gary, IN 46402</p>
            </div>
            <hr className="contact-divider" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div className="t-label-md" style={{ textTransform: "uppercase", fontWeight: 700, marginBottom: "8px" }}>Operating Hours</div>
                <p className="t-body-sm" style={{ color: "#444748" }}>Mon – Fri: 08:00 – 18:00 CST</p>
                <p className="t-body-sm" style={{ color: "#444748" }}>Sat: 09:00 – 13:00 (Dispatch Only)</p>
              </div>
              <div style={{ background: "#9dc3fe", padding: "16px", border: "1px solid #111" }}>
                <span className="material-symbols-outlined" style={{ color: "#265084", fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="map-box">
            <div className="map-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMqCoAJb0Opd_qyz9w_7W2bDkj--rVwLrfo9L0nZBZOCaNSTk21yMdYRCZP1ufFDEKxrcdNq-FXf7ybbNsGut4Eyq5GLmxt9MIQbIYzUr2jrarnod5T743ai5Uqcl8T2OUay0PjqGzXiwSuvMdVG3DYNlQ-1pU-JyYZki_tPM33LF3S3ids_HN-j2OtrPBkcJ7c5T9y8U4dtvSZ5B8vj4hs0imcCSRuuq8ZEe1e3Uqe2BMond32yAw')" }} />
            <div className="map-pin">
              <div className="map-pin-tag">
                <span className="material-symbols-outlined">push_pin</span> STEELFORCE HQ
              </div>
            </div>
          </div>

          {/* Cert Badges */}
          <div className="cert-badges-grid">
            {certBadges.map((badge) => (
              <div key={badge.label} className="cert-badge">
                <div className="cert-badge-img">
                  <Image src={badge.src} alt={badge.alt} fill className="object-contain" unoptimized />
                </div>
                <span className="cert-badge-label">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quote Form */}
        <div className="quote-form-card">
          <div className="trust-banner">24-Hour Response Guarantee</div>
          <div style={{ marginBottom: "48px", marginTop: "16px" }}>
            <h2 className="t-headline-md" style={{ marginBottom: "8px" }}>Technical Quote Request</h2>
            <p className="t-body-md" style={{ color: "#444748" }}>Please provide your project specifications below.</p>
          </div>

          {submitted && (
            <div className="success-banner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Your quote request has been submitted! Our engineers will respond within 24 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="form-grid-2">
              {[{ id: "full_name", label: "Full Name *", type: "text", placeholder: "John Doe" },
                { id: "company", label: "Company Name *", type: "text", placeholder: "Industrial Solutions Inc." },
                { id: "email", label: "Email Address *", type: "email", placeholder: "engineering@company.com" },
                { id: "phone", label: "Phone Number *", type: "tel", placeholder: "+1 (555) 000-0000" }
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="form-label">{f.label}</label>
                  <input id={f.id} name={f.id} type={f.type} required placeholder={f.placeholder} className="form-input" />
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="sector" className="form-label">Industry Sector *</label>
              <select id="sector" name="sector" required defaultValue="" className="form-select">
                <option value="" disabled>Select Industry Sector</option>
                <option value="logistics">Logistics & Warehousing</option>
                <option value="manufacturing">Heavy Manufacturing</option>
                <option value="agriculture">Agri-Structures</option>
                <option value="aviation">Aviation & Hangars</option>
                <option value="commercial">Commercial Mixed-Use</option>
                <option value="utilities">Utilities & Infrastructure</option>
                <option value="cold">Cold Storage</option>
                <option value="sports">Sports & Recreation</option>
              </select>
            </div>

            <div>
              <label htmlFor="details" className="form-label">Project Details & Scope *</label>
              <textarea id="details" name="details" required rows={5} placeholder="Describe spans, height requirements, and site location..." className="form-textarea" />
            </div>

            <div>
              <label className="form-label">Technical Drawings (PDF/CAD)</label>
              <div
                className={`drop-zone${dragging ? " dragging" : ""}`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "40px", color: "#385f94", display: "block", marginBottom: "8px" }}>upload_file</span>
                <p className="t-body-md">Drag and drop files or <span style={{ color: "#385f94", fontWeight: 700 }}>Browse</span></p>
                <p className="t-label-sm" style={{ color: "#444748", marginTop: "8px" }}>Maximum file size: 25MB (PDF, DWG, DXF)</p>
                {files && files.length > 0 && (
                  <p className="t-label-sm" style={{ color: "#385f94", marginTop: "12px" }}>✓ {files.length} file(s) selected</p>
                )}
                <input ref={fileInputRef} id="file_upload" name="file_upload" type="file" multiple className="hidden" onChange={(e) => setFiles(e.target.files)} accept=".pdf,.dwg,.dxf" />
              </div>
            </div>

            <div className="form-submit-row">
              <button type="submit" className="btn-primary" style={{ background: "#385f94" }}>
                Submit Quote Request <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <div className="form-security-note">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shield_lock</span>
                <span>Your data is encrypted and handled according to our secure engineering protocols.</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
