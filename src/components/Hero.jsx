
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">
            <div className="opportunity-badge">
  <span className="opportunity-dot"></span>
  OPEN TO OPPORTUNITIES
</div>
          <p className="hero-greeting">
            HELLO, I'M <span>RUTUJA ADAK</span>
          </p>

          <h1>
            Building Digital
            <br />
            Experiences with
            <br />
            <span>Purpose & Passion.</span>
          </h1>

          <h2>Software Developer | AI & Web Development</h2>

          <p className="hero-description">
            I'm a software developer passionate about creating
            meaningful web experiences. I enjoy turning ideas
            into functional, user-friendly applications through
            clean code and thoughtful design.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-btn primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a
              href="/RutujaAdak-Resume.pdf"
              className="hero-btn secondary-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume <span>↓</span>
            </a>
          </div>

         
        </div>

        <div className="hero-image-wrapper">

          <img
            src="/images/myimage.jpeg"
            alt="Rutuja Adak - Software Developer"
            className="hero-image"
          />

          <div className="hero-image-label">
            <span className="status-dot"></span>
            Software Developer
          </div>

          <div className="hero-traits">
            <span>CREATIVE THINKER</span>
            <span>CONTINUOUS LEARNER</span>
            <span>PROBLEM SOLVER</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
