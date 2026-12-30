
import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-label">05 — GET IN TOUCH</span>

          <h2>
            Let's build something <span>meaningful together.</span>
          </h2>

          <p>
            Have an opportunity, a project idea, or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">
            <h3>Let's connect.</h3>

            <p>
              I'm currently looking for opportunities to grow as a
              software developer and contribute to meaningful projects.
            </p>

            <a
              href="mailto:adakrutuja@gmail.com"
              className="contact-detail"
            >
              <span className="contact-icon">
                <Mail size={19} />
              </span>
              <span>
                <small>Email me</small>
                adakrutuja@gmail.com
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/rutuja-adak-4145082aa?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-detail"
            >
              <span className="contact-icon">
                <span className="linkedin-symbol">in</span>
              </span>
              <span>
                <small>LinkedIn</small>
                Connect with me
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/Rutuja-Adak"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-detail"
            >
              <span className="contact-icon">
                <span>&lt;/&gt;</span>
              </span>
              <span>
                <small>GitHub</small>
                Explore my repositories
              </span>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-location">
              <MapPin size={17} />
              Maharashtra, India
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
