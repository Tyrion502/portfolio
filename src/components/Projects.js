import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "To-Do List (React)",
      description:
        "A simple React app that helps users manage their daily tasks with an intuitive interface.",
      link: "https://tyrion502.github.io/react-todo-list/",
      code: "https://github.com/Tyrion502/react-todo-list",
    },
    {
      title: "Expense Tracker (React)",
      description:
        "A modern expense tracker built with React to track income and expenses efficiently.",
      link: "https://tyrion502.github.io/expense-tracker/",
      code: "https://github.com/Tyrion502/expense-tracker",
    },
    {
      title: "Badminton Store (HTML/CSS)",
      description:
        "An online badminton store webpage built using HTML, CSS, and basic JavaScript.",
      link: "https://tyrion502.github.io/TYRION-STORE/",
      code: "https://github.com/Tyrion502/TYRION-STORE",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <p>
        Here are some of my favorite projects I’ve built using different
        technologies.
      </p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-buttons">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn demo"
                >
                  🔗 Live Demo
                </a>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn code"
                >
                  💻 View Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
