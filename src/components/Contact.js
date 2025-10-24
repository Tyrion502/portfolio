import React from "react";
import "./Contact.css"; // 若无文件，我也可以给样式

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p className="contact-sub">
        Feel free to reach out for internship opportunities or project collaborations.
      </p>
      <div className="contact-buttons">
        <a href="mailto:kahchun0502@gmail.com" className="contact-btn primary">
          ✉️ Email
        </a>
        <a
          href="https://github.com/Tyrion502"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          💻 GitHub
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          🔗 LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;
