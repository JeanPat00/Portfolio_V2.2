import React from "react";
import "./Contact.css";
// sections/Contact/Contact.jsx
// 联系方式区域

export default function Contact({ t }) {
  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>{t.contactTitle}</h2>
        </div>
        <ul className="contact-list">
          <li>
            📧 {t.emailLabel}:{" "}
            <a href="mailto:hlin426@uwo.ca">hlin426@uwo.ca</a>/
            <a href="mailto:linhuihong020817@163.com">linhuihong020817@163.com</a>
          </li>
          <li>
            💼 LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/george-lin-049b00313/"
              target="_blank"
              rel="noreferrer"
            >
              Huihong (George) Lin
            </a>
          </li>
          <li>
            💻 GitHub:{" "}
            <a
              href="https://github.com/JeanPat00"
              target="_blank"
              rel="noreferrer"
            >
              JeanPat00
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
