
import React from "react";
import "./Skills.css";

function Skills() {

 const skills = [
  { name: "HTML5", icon: "🌐", level: "Advanced", percent: "85%" },
  { name: "CSS3", icon: "🎨", level: "Intermediate", percent: "80%" },
  { name: "JavaScript", icon: "⚡", level: "Intermediate", percent: "75%" },
  { name: "React.js", icon: "⚛️", level: "Intermediate", percent: "75%" },
  { name: "Node.js", icon: "🟢", level: "Beginner", percent: "60%" },
  { name: "MERN Stack", icon: "🚀", level: "Learning", percent: "50%" }
];

  return (
    <section className="skills">

      <div className="skills-heading">
        <h1>My <span>Skills</span></h1>
        <p>Technologies I work with</p>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div
            className="skill-card"
            key={index}
            style={{ animationDelay: `${index * 0.15}s` }}
          >

            <div className="skill-icon">
              {skill.icon}
            </div>

            <h2>{skill.name}</h2>

            <p>{skill.level}</p>

            <div className="skill-progress">
              <div
                className="skill-progress-bar"
                style={{ width: skill.percent }}
              ></div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
