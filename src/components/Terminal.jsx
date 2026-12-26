import { useMemo, useState } from "react";
import "./Terminal.css";

const commands = {
  help: ["Available commands:", "about  — a short introduction", "skills — technical areas", "projects — selected work", "journey — key milestones", "contact — ways to connect", "clear — clear this terminal"],
  about: ["I'm Girjendra, a Computer Science student focused on AI/ML.", "I enjoy problem solving, research and building practical software."],
  skills: ["C++ · Python · SQL · Java · C", "Machine Learning · Computer Vision · YOLOv8 · GANs", "Git/GitHub · Android Studio · Google Colab · ESP32"],
  projects: ["AI + IoT Industrial Safety — YOLOv8s, ESP32, Flask, React", "Diabetes Prediction — Machine Learning", "Web Chess — browser-based chess", "MathMaster Kids · Grid O-X — Android projects"],
  journey: ["1,200+ DSA problems solved", "40+ coding contests", "GeekStreak60 completed", "Research internship completed at IIITDM Jabalpur"],
  contact: ["Email: shivaji12889@gmail.com", "GitHub: github.com/Girjendra", "LinkedIn: linkedin.com/in/girjendra/"],
};

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([{ command: "help", output: commands.help }]);
  const [sequence, setSequence] = useState(0);
  const output = useMemo(() => history.slice(-7), [history]);

  function runCommand(event) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const response = commands[command] || [`Command not found: ${command}`, "Type 'help' to see available commands."];
    setHistory((items) => [...items, { command, output: response }]);
    setSequence((n) => n + 1);
    setInput("");
  }

  return (
    <section id="terminal" className="terminal-section">
      <div className="terminal-wrap">
        <header><span>AN INTERACTIVE CORNER</span><h2>A little terminal, <em>a lot to explore.</em></h2><p>Try a command and explore this portfolio from a developer's point of view.</p></header>
        <div className="terminal-window">
          <div className="terminal-bar"><div><i/><i/><i/></div><span>girjendra@portfolio: ~</span><small>INTERACTIVE SHELL</small></div>
          <div className="terminal-body" aria-live="polite">
            <p className="terminal-welcome">Welcome. Type <b>help</b> to explore.</p>
            {output.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}-${sequence}`}><p><span>visitor@portfolio</span>:~$ {entry.command}</p>{entry.output.map((line, i) => <p className="terminal-output" key={i}>{line}</p>)}</div>)}
            <form onSubmit={runCommand} className="terminal-form"><label htmlFor="terminal-input">visitor@portfolio:~$</label><input id="terminal-input" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck="false" aria-label="Terminal command" /><button type="submit">RUN ↵</button></form>
          </div>
          <div className="terminal-shortcuts">{["help","about","skills","projects","journey","contact"].map((cmd)=><button key={cmd} type="button" onClick={()=>{setInput(cmd);}}>{cmd}</button>)}</div>
        </div>
      </div>
    </section>
  );
}
