import { useState } from "react";
import "./Skills.css";

const groups = {
  Languages: [
    { name: "C++", context: "Problem solving · DSA" },
    { name: "Python", context: "Machine learning · Automation" },
    { name: "SQL", context: "Queries · Data handling" },
    { name: "Java", context: "Android development" },
    { name: "Kotlin", context: "Android fundamentals" },
    { name: "C", context: "Programming foundations" },
  ],
  "AI / ML": [
    { name: "Machine Learning", context: "Predictive modelling" },
    { name: "Computer Vision", context: "Object detection · OpenCV" },
    { name: "YOLOv8", context: "Industrial safety detection" },
    { name: "Scikit-learn", context: "Model development" },
    { name: "GANs", context: "Research exploration · 5G IDS" },
    { name: "Google Colab", context: "Model training · GPU workflows" },
  ],
  Development: [
    { name: "React", context: "Portfolio · Project dashboards" },
    { name: "JavaScript", context: "Frontend development" },
    { name: "HTML / CSS", context: "Responsive interfaces" },
    { name: "Flask", context: "Python backend" },
    { name: "Streamlit", context: "ML application interfaces" },
    { name: "Android Studio", context: "Android applications" },
  ],
  Tools: [
    { name: "Git & GitHub", context: "Version control · Collaboration" },
    { name: "Vite", context: "Frontend tooling" },
    { name: "Tailwind CSS", context: "UI styling" },
    { name: "ESP32", context: "IoT sensor integration" },
    { name: "SQLite", context: "Project data storage" },
    { name: "Cisco Packet Tracer", context: "Network labs" },
  ],
};

const categoryNotes = {
  Languages: "The programming foundations I use for problem solving and application development.",
  "AI / ML": "Tools and methods explored through machine-learning projects and research.",
  Development: "Technologies used to turn ideas and models into usable applications.",
  Tools: "The development, version-control, hardware and learning tools in my workflow.",
};

export default function Skills() {
  const [active, setActive] = useState("Languages");
  return (
    <section id="skills" className="skills-section">
      <div className="skills-wrap">
        <header className="skills-heading">
          <span>MY TECH STACK</span>
          <h2>Tools I use to <em>turn ideas into reality.</em></h2>
          <p>Explore the technologies I've worked with across coursework, research and hands-on projects.</p>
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
        <p className="skills-footnote">A practical snapshot of my toolkit — not a ranking or a claim of equal proficiency across every technology.</p>
      </div>
    </section>
  );
}
