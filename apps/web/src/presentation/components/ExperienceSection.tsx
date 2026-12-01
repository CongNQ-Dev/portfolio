/**
 * ExperienceSection — work timeline and education. Server component.
 * Data arrives as props from the page (no API calls here).
 */
import type { Experience, Education } from "@/types";

interface ExperienceSectionProps {
  experience: Experience[];
  education: Education[];
}

export default function ExperienceSection({ experience, education }: ExperienceSectionProps) {
  if (experience.length === 0 && education.length === 0) return null;

  return (
    <section id="experience" style={{ padding: "80px 15vw" }}>
      <p style={titleStyle}>Experience</p>

      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        {experience.map((job) => (
          <div key={job.id} style={cardStyle}>
            <div style={rowStyle}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#ffffff" }}>{job.company}</h3>
              <span style={mutedStyle}>{job.location}</span>
            </div>
            <div style={{ ...rowStyle, marginBottom: 16 }}>
              <span style={{ fontSize: 14, color: "#cccccc", fontStyle: "italic" }}>
                {job.role} — {job.employment}
              </span>
              <span style={mutedStyle}>{job.period}</span>
            </div>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              {job.highlights.map((h) => (
                <li key={h} style={{ fontSize: 13, lineHeight: 1.7, color: "#aaaaaa" }}>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {education.length > 0 && (
        <>
          <p style={{ ...titleStyle, marginTop: 64 }}>Education</p>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            {education.map((ed) => (
              <div key={ed.id} style={cardStyle}>
                <div style={rowStyle}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#ffffff" }}>{ed.school}</h3>
                  <span style={mutedStyle}>{ed.location}</span>
                </div>
                <div style={rowStyle}>
                  <span style={{ fontSize: 14, color: "#cccccc", fontStyle: "italic" }}>{ed.degree}</span>
                  {ed.period && <span style={mutedStyle}>{ed.period}</span>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: 1,
  color: "#ffffff",
  marginBottom: 48,
  textAlign: "center",
};

const cardStyle: React.CSSProperties = {
  background: "#1a1a1a",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: "24px 28px",
  marginBottom: 20,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 4,
};

const mutedStyle: React.CSSProperties = { fontSize: 12, color: "#888888", letterSpacing: 0.5 };
