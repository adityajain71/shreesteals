import Link from "next/link";
import { groupCompanies } from "@/lib/data";

export default function GroupCompanies() {
  return (
    <section className="group-section">
      <div className="section-header-row">
        <div>
          <span className="section-label">Strength in Unity</span>
          <h2 className="t-headline-lg section-heading-inline">Group of Companies</h2>
        </div>
        <div className="section-divider-line" />
      </div>
      <p className="t-body-lg group-subtitle">
        Shree Steel Processors is part of a synergistic group of companies, each contributing specialized expertise to deliver end-to-end industrial solutions.
      </p>
      <div className="group-grid">
        {groupCompanies.map((company) => (
          <div key={company.name} className="group-card">
            <div className="group-card-icon">
              <span className="material-symbols-outlined">{company.icon}</span>
            </div>
            <div className="group-card-focus">{company.focus}</div>
            <h3 className="group-card-name">{company.name}</h3>
            <p className="group-card-desc">{company.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
