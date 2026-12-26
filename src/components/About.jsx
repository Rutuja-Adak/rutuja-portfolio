
import { ArrowUpRight, GraduationCap, Code2, Terminal } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <span className="section-label">01 — ABOUT ME</span>

        <h2>
          More than just  <span>writing code.</span>
        </h2>
      </div>

      <div className="about-content">

        <div className="about-intro">

          <p className="about-lead">
            I'm Rutuja Adak, an aspiring software developer
            who enjoys turning ideas into practical digital
            experiences.
          </p>

          <p>
            My interests lie in full-stack web development and
            building applications that solve real-world problems.
            I enjoy exploring new technologies, understanding how
            things work behind the scenes, and continuously
            improving my development skills.
          </p>

          <p>
            I believe good software is not just about functionality.
            It's also about creating experiences that are useful,
            intuitive, and reliable.
          </p>

          <a href="#projects" className="about-link">
            Explore my projects <ArrowUpRight size={17} />
          </a>

        </div>

        <div className="about-highlights">

          <div className="about-highlight-card">
            <div className="highlight-icon">
              <GraduationCap size={22} />
            </div>

            <div>
              <h3>2026 Graduate</h3>
              <p>
                Electronics and Computer Engineering graduate
                passionate about technology.
              </p>
            </div>
          </div>

          <div className="about-highlight-card">
            <div className="highlight-icon">
              <Code2 size={22} />
            </div>
<div>
      <h3>6 Months Experience</h3>
      <p>
        Hands-on experience with AI development, RAG,
        LLMs, Python, and Supabase.
      </p>
    </div>
  </div>

  <div className="about-highlight-card">
    <div className="highlight-icon">
      <Terminal size={22} />
    </div>
            <div>
              <h3>Software Developer</h3>
              <p>
                 Working with React, Python, backend development,
                APIs, and AI-powered applications.
              </p>
            </div>
          </div>

          

           
          

        </div>

      </div>
    </section>
  );
}

export default About;
