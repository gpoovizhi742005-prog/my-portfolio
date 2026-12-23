
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-heading">
        <h1>About <span>Me</span></h1>
        <p>Get to know more about me</p>
      </div>

      <div className="about-container">

        <div className="about-content">
          <h2>Hello! I'm <span>Poovizhi</span></h2>

          <h3>Frontend React Developer</h3>

          <p>
            I'm a passionate and motivated fresher React Developer
            from Chennai. I enjoy creating modern, responsive and
            user-friendly web applications.
          </p>

          <p>
            I have knowledge of HTML, CSS, JavaScript, React.js
            and Node.js. I'm interested in learning new technologies
            and improving my development skills.
          </p>

          <p>
            My goal is to start my career in a reputed IT company
            where I can contribute my skills and grow as a developer.
          </p>

          <a
            href="/poovizhi.pdf"
            download
            className="about-btn"
          >
            Download Resume
          </a>
        </div>

        <div className="about-details">

          <div className="about-card">
            <h3>🎓 Education</h3>
            <h4>M.A.M College of Engineering</h4>
            <p>Trichy, Tamil Nadu</p>
            <p>Bachelor's Degree Graduate</p>
          </div>

          <div className="about-card">
            <h3>💻 Career</h3>
            <h4>Fresher</h4>
            <p>Frontend React Developer</p>
            <p>Looking for an opportunity</p>
          </div>

          <div className="about-card">
            <h3>🚀 Skills</h3>
            <p>HTML | CSS | JavaScript</p>
            <p>React.js | Node.js</p>
            <p>MERN Stack</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
