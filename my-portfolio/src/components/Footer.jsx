import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>Poovizhi<span>.</span></h2>

      <p>Frontend React Developer | MERN Stack Learner</p>

      <div className="footer-social">
        <a href="https://github.com/YOUR_USERNAME"
          target="_blank" rel="noreferrer" aria-label="GitHub">
          <i className="fa-brands fa-github"></i>
        </a>

        <a href="https://linkedin.com/in/YOUR_USERNAME"
          target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <i className="fa-brands fa-linkedin"></i>
        </a>

        <a href="mailto:https://mail.google.com/mail/u/0/#inbox" aria-label="Email">
          <i className="fa-solid fa-envelope"></i>
        </a>
      </div>

      <div className="footer-line"></div>

      <p className="copyright">
        © 2026 Poovizhi. 
      </p>
    </footer>
  );
}

export default Footer;