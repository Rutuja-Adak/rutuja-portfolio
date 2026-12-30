
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      category: "MERN STACK DEVELOPMENT",
      title: "PackGo",
      subtitle: "Full-Stack Travel Planning Platform",
      description:
        "A full-stack travel planning platform designed to help users discover destinations, organize trips, manage travel expenses, and explore booking options through one connected experience.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
      ],
      demo: "https://packgo-frontend.vercel.app/",
      github: "https://github.com/Rutuja-Adak/packgo-frontend.git",
    },
    {
      number: "02",
      category: "AI / GENERATIVE AI",
      title: "RepoSage",
      subtitle: "AI-Powered Python Codebase Intelligence Platform",
      description:
        "An intelligent codebase analysis platform that helps developers understand complex Python repositories using AI and code analysis. It provides RAG-powered code assistance, code exploration, dependency visualization, change impact analysis, architecture insights, module analysis, and advanced code search.",
      technologies: [
        "React.js",
        "Python",
        "FastAPI",
        "Supabase",
        "Groq LLM",
        "RAG",
        "AST Parsing",
        "Sentence Transformers",
      ],
      demo: "https://reposage-frontend-rho.vercel.app",
      github: "https://github.com/Rutuja-Adak/RepoSage.git",
    },
    {
      number: "03",
      category: "AI / GENERATIVE AI",
      title: "SkyJet",
      subtitle: "RAG-Powered Airline Customer Support Chatbot",
      description:
        "An intelligent customer support chatbot that retrieves relevant information from airline documents and provides contextual responses. Includes document processing, hybrid search, conversation context, and human escalation.",
      technologies: [
        "React.js",
        "Python",
        "Flask",
        "Supabase",
        "RAG",
        "LLMs",
      ],
      demo: "",
      github: "https://github.com/Rutuja-Adak/-Airline-RAG-Chatbot.git",
    },
    {
      number: "04",
      category: "AI / DATA ANALYSIS",
      title: "Risk Analyzer Tool",
      subtitle: "Research Paper Analysis & Risk Assessment",
      description:
        "A research paper analysis tool designed to process research documents and extract meaningful insights. The project also includes analytical approaches such as SWOT analysis and FMEA for structured risk assessment.",
      technologies: [
        "Python",
        "AI",
        "NLP",
        "Supabase",
        "REST APIs",
        "Document Processing",
      ],
      demo: "",
      github: "",
    },
    {
      number: "05",
      category: "WEB DEVELOPMENT",
      title: "InterviewPrepBot",
      subtitle: "Interview Preparation Application",
      description:
        "A web-based application designed to support interview preparation through an interactive user experience and organized interview practice resources.",
      technologies: [
        "React.js",
        "JavaScript",
        "Python",
        "API Integration",
      ],
      demo: "",
      github: "https://github.com/Rutuja-Adak/InterviewPrepBot.git",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="section-label">03 — SELECTED WORK</span>

          <h2>
            Projects that bring <span>ideas to life.</span>
          </h2>

          <p>
            A collection of projects where I turn ideas into practical
            applications using web development and AI technologies.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <h4>{project.subtitle}</h4>

                <p className="project-description">
                  {project.description}
                </p>
              </div>

              <div className="project-bottom">
                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project <span>↗</span>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub <span>&lt;/&gt;</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
