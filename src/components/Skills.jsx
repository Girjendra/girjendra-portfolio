import { useState } from "react";
import "./Skills.css";

const groups = {
  Languages: [
    { name: "C++", context: "Strong · DSA and problem solving" },
    { name: "Python", context: "Working knowledge · Machine learning" },
    { name: "SQL", context: "Strong · Queries and data handling" },
    { name: "Java", context: "Fundamentals · Android coursework" },
    { name: "C", context: "Programming foundations" },
  ],
  "AI / ML": [
    { name: "Machine Learning", context: "Model development and evaluation" },
    { name: "Computer Vision", context: "Object detection · OpenCV" },
    { name: "YOLOv8", context: "Industrial-safety detection project" },
    { name: "Scikit-learn", context: "Classical machine-learning workflows" },
    { name: "GANs", context: "Research exploration for 5G IDS" },
    { name: "Google Colab", context: "Model training and GPU workflows" },
  ],
  "Core Areas": [
    { name: "Data Structures & Algorithms", context: "1,200+ problems solved" },
    { name: "Competitive Programming", context: "40+ coding contests" },
    { name: "Cybersecurity Research", context: "5G network intrusion detection" },
    { name: "IoT Integration", context: "ESP32 sensor-based project work" },
  ],
  "Tools & Platforms": [
    { name: "Git & GitHub", context: "Version control and collaboration" },
    { name: "Android Studio", context: "Android application development" },
    { name: "Google Colab", context: "Notebook-based ML experiments" },
    { name: "Cisco Packet Tracer", context: "Computer networks lab practice" },
    { name: "ESP32", context: "Microcontroller and sensor integration" },
    { name: "Streamlit", context: "Machine-learning app interface" },
  ],
};

const categoryNotes = {
  Languages: "Programming languages I've studied and used, with an honest indication of my current level.",
  "AI / ML": "Methods and tools applied in machine-learning projects and research exploration.",
  "Core Areas": "Problem-solving strengths and technical domains I've explored through hands-on work.",
  "Tools & Platforms": "Platforms and tools I've used in projects, coursework and experiments.",
};

export default function Skills() {
  const [active, setActive] = useState("Languages");
  return (
    <section id="skills" className="skills-section">
      <div className="skills-wrap">
        <header className="skills-heading">
          <span>MY TECH STACK</span>
          <h2>What I know, <em>and what I've built with it.</em></h2>
          <p>A realistic snapshot of my technical foundations, project experience and areas of exploration.</p>
        </header>
        <div className="skills-explorer">
          <nav className="skills-tabs" aria-label="Skill categories">
            {Object.keys(groups).map((category) => (
              <button key={category} type="button" className={active === category ? "active" : ""} onClick={() => setActive(category)} aria-pressed={active === category}>
                {category}<span>{String(groups[category].length).padStart(2, "0")}</span>
              </button>
            ))}
          </nav>
          <div className="skills-content" aria-live="polite">
            <div className="skills-content-heading"><div><small>EXPLORING CATEGORY</small><h3>{active}</h3></div><p>{categoryNotes[active]}</p></div>
            <div className="skills-grid">
              {groups[active].map((skill, index) => (
                <article className="skill-tile" key={skill.name}>
                  <span className="skill-number">0{index + 1}</span>
                  <span className="skill-mark">{skill.name.slice(0, 2).toUpperCase()}</span>
                  <div><h4>{skill.name}</h4><p>{skill.context}</p></div>
                  <span className="skill-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </div>
        <p className="skills-footnote">I only list technologies and areas I've genuinely studied, practised or used. Project exposure does not imply equal proficiency.</p>
      </div>
    </section>
  );
}
