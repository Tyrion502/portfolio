import React from "react";
import "./Skills.css";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "React Native",
    "Java",
    "C++",
    "Bootstrap",
    "SQL",
    "GitHub",
  ];

  return (
    <section className="skills">
      <h2>💡 Skills</h2>
      <p>
        These are the main technologies and tools I’ve learned and practiced
        through my projects and self-learning journey.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
