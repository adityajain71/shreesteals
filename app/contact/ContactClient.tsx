"use client";

import { useState, useRef } from "react";
import { siteConfig } from "@/lib/data";

export default function ContactClient() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false); setFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Client-side form handling — collects data and shows confirmation
    // TODO: Wire to a backend service (Formspree, EmailJS, or API route) for actual email delivery
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form submission data:", data);
    
    // Simulate submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setSubmitting(false);
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="contact-page">
      {/* ── Contact Info + Map ────────────────────────────────────── */}
      <div className="contact-cols">
        {/* Left Column: Info */}
        <div className="contact-info-side">
          <div className="contact-info-card">
            <span className="t-label-sm" style={{ textTransform: "uppercase", color: "#385f94", display: "block", marginBottom: "8px" }}>Head Office & Works</span>
            <h2 className="t-headline-sm" style={{ marginBottom: "24px" }}>Shree Steel Processors</h2>
            <div className="space-y-4">
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <p className="t-body-md">{siteConfig.address.line1}<br />{siteConfig.address.line2}<br />{siteConfig.address.state}</p>
              </div>
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">call</span>
                <p className="t-body-md">{siteConfig.phone}</p>
              </div>
              <div className="quote-contact-item">
                <span className="material-symbols-outlined">mail</span>
                <p className="t-body-md">{siteConfig.email}</p>
              </div>
            </div>
            <hr className="contact-divider" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div className="t-label-md" style={{ textTransform: "uppercase", fontWeight: 700, marginBottom: "8px" }}>Working Hours</div>
                <p className="t-body-sm" style={{ color: "#444748" }}>{siteConfig.workingHours.weekdays}</p>
                <p className="t-body-sm" style={{ color: "#444748" }}>{siteConfig.workingHours.weekend}</p>
              </div>
              <div style={{ background: "#9dc3fe", padding: "16px", border: "1px solid #111" }}>
                <span className="material-symbols-outlined" style={{ color: "#265084", fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
            </div>
          </div>

          {/* Real Google Maps embed */}
          <div className="contact-map-box">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shree Steel Processors Location"
            />
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="quote-form-card">
          <div className="trust-banner">48-Hour Response Guarantee</div>
          <div style={{ marginBottom: "48px", marginTop: "16px" }}>
            <h2 className="t-headline-md" style={{ marginBottom: "8px" }}>Enquiry Form</h2>
            <p className="t-body-md" style={{ color: "#444748" }}>Send us your project requirements and our team will get back to you within 48 hours.</p>
          </div>

          {submitted && (
            <div className="success-banner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Thank you! Your enquiry has been submitted. Our team will respond within 48 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="form-grid-2">
              {[
                { id: "full_name", label: "Full Name *", type: "text", placeholder: "Your Full Name" },
                { id: "company", label: "Company Name *", type: "text", placeholder: "Your Company" },
                { id: "email", label: "Email Address *", type: "email", placeholder: "you@company.com" },
                { id: "phone", label: "Phone Number *", type: "tel", placeholder: "+91 98765 43210" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="form-label">{f.label}</label>
                  <input id={f.id} name={f.id} type={f.type} required placeholder={f.placeholder} className="form-input" />
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="service" className="form-label">Service Required *</label>
              <select id="service" name="service" required defaultValue="" className="form-select">
                <option value="" disabled>Select a Service</option>
                <option value="peb">Pre-Engineered Buildings</option>
                <option value="parking">Parking Structures</option>
                <option value="material-handling">Material Handling Equipment</option>
                <option value="auto">Automobile Components</option>
                <option value="shipbuilding">Shipbuilding Components</option>
                <option value="solar">Solar Mounting Structures</option>
                <option value="general">General Engineering & Fabrication</option>
                <option value="other">Other / Custom Requirement</option>
              </select>
            </div>

            <div>
              <label htmlFor="details" className="form-label">Project Details *</label>
              <textarea id="details" name="details" required rows={5} placeholder="Describe your requirements — structure type, dimensions, location, timeline, etc." className="form-textarea" />
            </div>

            <div>
              <label className="form-label">Technical Drawings (Optional)</label>
              <div
                className={`drop-zone${dragging ? " dragging" : ""}`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "40px", color: "#385f94", display: "block", marginBottom: "8px" }}>upload_file</span>
                <p className="t-body-md">Drag and drop files or <span style={{ color: "#385f94", fontWeight: 700 }}>Browse</span></p>
                <p className="t-label-sm" style={{ color: "#444748", marginTop: "8px" }}>PDF, DWG, DXF — Max 25MB</p>
                {files && files.length > 0 && (
                  <p className="t-label-sm" style={{ color: "#385f94", marginTop: "12px" }}>✓ {files.length} file(s) selected</p>
                )}
                <input ref={fileInputRef} id="file_upload" name="file_upload" type="file" multiple className="hidden" onChange={(e) => setFiles(e.target.files)} accept=".pdf,.dwg,.dxf" />
              </div>
            </div>

            <div className="form-submit-row">
              <button type="submit" className="btn-primary" style={{ background: "#385f94" }} disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Enquiry"} <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <div className="form-security-note">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shield_lock</span>
                <span>Your data is handled securely and never shared with third parties.</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
