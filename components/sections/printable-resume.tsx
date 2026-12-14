import React from "react";
import { PRINT_RESUME } from "@/lib/portfolio-data";

/**
 * Dedicated print-only resume sheet matching Usman Usman Abubakar's
 * official 2-page PDF resume layout verbatim. Hidden on screen and
 * rendered cleanly when clicking "Print Resume" or pressing Ctrl+P.
 */
export function PrintableResume() {
  return (
    <article
      id="printable-resume"
      aria-label="Printable Resume"
      className="print-resume-sheet"
    >
      {/* Header: Name + Contact Left, Framed Portrait Right */}
      <header className="pr-header">
        <div className="pr-header-info">
          <h1 className="pr-name">{PRINT_RESUME.fullName}</h1>
          <p className="pr-subtitle">{PRINT_RESUME.subtitle}</p>
          <p className="pr-contact">{PRINT_RESUME.contactLine}</p>
        </div>
        <div className="pr-photo-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt={PRINT_RESUME.fullName}
            className="pr-photo"
          />
        </div>
      </header>

      <hr className="pr-divider-heavy" />

      {/* Career Objective */}
      <section className="pr-section">
        <h2 className="pr-section-title">CAREER OBJECTIVE</h2>
        <p className="pr-paragraph">{PRINT_RESUME.objective}</p>
      </section>

      {/* Education */}
      <section className="pr-section">
        <h2 className="pr-section-title">EDUCATION</h2>
        <div className="pr-row-between">
          <strong className="pr-item-title">
            {PRINT_RESUME.education.degree}
          </strong>
          <strong className="pr-item-meta">
            {PRINT_RESUME.education.meta}
          </strong>
        </div>
        <p className="pr-italic">{PRINT_RESUME.education.institution}</p>
      </section>

      {/* Technical Skills */}
      <section className="pr-section">
        <h2 className="pr-section-title">TECHNICAL SKILLS</h2>
        <table className="pr-skills-table">
          <tbody>
            {PRINT_RESUME.technicalSkills.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="pr-skill-label">
                  {row.label}
                </th>
                <td className="pr-skill-value">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Relevant Experience */}
      <section className="pr-section">
        <h2 className="pr-section-title">RELEVANT EXPERIENCE</h2>
        {PRINT_RESUME.relevantExperience.map((exp) => (
          <div key={exp.heading} className="pr-entry">
            <div className="pr-row-between">
              <strong className="pr-item-title">{exp.heading}</strong>
              <strong className="pr-item-meta">{exp.period}</strong>
            </div>
            <ul className="pr-bullets">
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Key Engineering Projects */}
      <section className="pr-section">
        <h2 className="pr-section-title">KEY ENGINEERING PROJECTS</h2>
        {PRINT_RESUME.keyProjects.map((proj) => (
          <div key={proj.heading} className="pr-entry">
            <div className="pr-row-between">
              <strong className="pr-item-title">{proj.heading}</strong>
              <strong className="pr-item-meta">{proj.meta}</strong>
            </div>
            <ul className="pr-bullets">
              {proj.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Awards, Certifications & Leadership */}
      <section className="pr-section">
        <h2 className="pr-section-title">
          AWARDS, CERTIFICATIONS &amp; LEADERSHIP
        </h2>
        <ul className="pr-bullets">
          {PRINT_RESUME.awardsLeadership.map((item) => (
            <li key={item.lead}>
              <strong>{item.lead}</strong>
              {item.body}
            </li>
          ))}
        </ul>
      </section>

      {/* Referees */}
      <section className="pr-section pr-no-break">
        <h2 className="pr-section-title">REFEREES</h2>
        <div className="pr-referees">
          {PRINT_RESUME.referees.map((ref) => (
            <div key={ref.name} className="pr-referee-item">
              <p>
                <strong>{ref.name}</strong>
                {ref.role}
              </p>
              <p>{ref.contact}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
