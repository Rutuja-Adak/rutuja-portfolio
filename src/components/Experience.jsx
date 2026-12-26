
import { GraduationCap, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import "./Experience.css";

function ExperienceEducation() {
  return (
    <section className="experience-education" id="experience">
      <div className="ee-container">

        <div className="ee-heading">
          <span className="section-label">04 — MY JOURNEY</span>
          <h2>
            Education & <span>Experience.</span>
          </h2>
          <p>
            My academic background and practical experience
            that shaped my journey in technology.
          </p>
        </div>

        <div className="ee-grid">

          {/* EDUCATION - LEFT */}
          <div className="ee-column">
            <div className="ee-column-heading">
              <GraduationCap size={23} />
              <h3>Education</h3>
            </div>

            <div className="ee-card">
              <span className="ee-year">2023 — 2026</span>
              <h4>B.E. Electronics & Computer Engineering</h4>
              <p className="ee-institute">
                Pravara Rural Engineering College, Loni
              </p>
              <div className="ee-detail">
                <MapPin size={14} />
                Loni, Maharashtra
              </div>
              <div className="ee-score">
                CGPA: <strong>8.81</strong>
              </div>
            </div>

            <div className="ee-card">
              <span className="ee-year">2020 — 2023</span>
              <h4>Diploma in Information Technology</h4>
              <p className="ee-institute">
                Government Polytechnic, Nashik
              </p>
              <div className="ee-detail">
                <MapPin size={14} />
                Nashik, Maharashtra
              </div>
              <div className="ee-score">
                Percentage: <strong>79.75%</strong>
              </div>
            </div>
          </div>

          {/* EXPERIENCE - RIGHT */}
          <div className="ee-column">
            <div className="ee-column-heading">
              <BriefcaseBusiness size={23} />
              <h3>Experience</h3>
            </div>

            <div className="ee-card experience-card">
              <span className="ee-year">6 Months Internship</span>

              <h4>AI Developer Intern</h4>

              <p className="ee-institute">
                SYSAI Labs
              </p>

              <div className="ee-detail">
                <CalendarDays size={14} />
                Internship Experience
              </div>

              <p className="ee-description">
                Worked on AI-powered application development,
                focusing on Python-based solutions, RAG pipelines,
                and document analysis workflows.
              </p>

              <div className="ee-skills">
                <span>Python</span>
                <span>Artificial Intelligence</span>
                <span>RAG</span>
                <span>LLMs</span>
                <span>Supabase</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ExperienceEducation;
