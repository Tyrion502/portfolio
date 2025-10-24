import React, { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
  const roles = [
    "Aspiring Full Stack Developer",
    "Web Developer",
    "Java Programmer",
    "React Enthusiast",
  ];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typing animation logic
  useEffect(() => {
    if (index === roles.length) return;

    const timeout = setTimeout(() => {
      setText(
        reverse
          ? roles[index].substring(0, subIndex - 1)
          : roles[index].substring(0, subIndex + 1)
      );

      if (!reverse && subIndex === roles[index].length) {
        setTimeout(() => setReverse(true), 1000);
      } else if (reverse && subIndex === 0) {
        setReverse(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }

      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, roles]);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Hi, I'm <span className="highlight">Hoo Kah Chun</span> 👋
        </h1>

        <h2>
          <span className="typed-text">{text}</span>
          <span className="cursor">|</span>
        </h2>

        <p>
          Passionate about web and mobile development. I enjoy building
          interactive, user-friendly applications using <b>React</b>,{" "}
          <b>Java</b>, and <b>SQL</b>. Currently exploring{" "}
          <b>React Native</b> to expand my mobile app development skills.
        </p>

        <a href="#projects" className="hero-btn">
          View My Projects 🚀
        </a>
      </div>
    </section>
  );
}

export default Hero;
