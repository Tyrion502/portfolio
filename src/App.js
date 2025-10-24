import React from "react";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  // 把你的项目链接放在这里（方便管理）
  const projects = [
    {
      title: "Expense Tracker",
      desc: "Track income and expenses, auto balance calculation, data saved in LocalStorage.",
      tech: ["React", "LocalStorage", "CSS"],
      link: "https://tyrion502.github.io/expense-tracker/"
    },
    {
      title: "React To-Do List",
      desc: "Task manager with add/delete, dark mode, LocalStorage persistence.",
      tech: ["React", "Hooks", "CSS"],
      link: "https://tyrion502.github.io/react-todo-list/"
    },
    {
      title: "Student Management System (Java)",
      desc: "Desktop app for student CRUD and grades (Java Swing).",
      tech: ["Java", "Swing"],
      link: "#" // 若你上传到 GitHub，放真实链接
    },
    {
      title: "Gary Store (HTML/CSS)",
      desc: "E-commerce layout demo inspired by Shopee.",
      tech: ["HTML", "CSS"],
      link: "https://garyhoo502.github.io/html-portfolio/" // 或更新后的链接
    },
  ];

  return (
    <div className="site">
      <div className="container">
        <Hero />
        <Skills />
        <Projects projects={projects} />
        <Contact />
        <footer className="footer">
          © {new Date().getFullYear()} Hoo Kah Chun — Created with React
        </footer>
      </div>
    </div>
  );
}

export default App;
