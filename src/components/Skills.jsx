
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
} from "lucide-react";

import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      icon: <Code2 size={23} />,
      title: "Frontend Development",
      description: "Creating responsive and interactive user interfaces.",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
    },
    {
      icon: <Server size={23} />,
      title: "Backend Development",
      description: "Developing APIs and application-side functionality.",
      skills: ["Python",  "Node.js", "Express.js", "REST API","FastAPIs"],
    },
    {
      icon: <Database size={23} />,
      title: "Database",
      description: "Managing and working with structured and unstructured data.",
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Supabase"],
    },
    {
      icon: <BrainCircuit size={23} />,
      title: "AI & Development Tools",
      description: "Exploring intelligent applications and development tools.",
      skills: ["RAG", "LLMs","LangChain","Vector search", "Git", "GitHub", "Postman", "VS Code"],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-label">02 — MY EXPERTISE</span>

          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <p>
            A collection of technologies and tools I use to build
            applications, solve problems, and bring ideas to life.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-card-top">
                <div className="skill-icon">
                  {category.icon}
                </div>

                <span className="skill-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{category.title}</h3>

              <p className="skill-description">
                {category.description}
              </p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
