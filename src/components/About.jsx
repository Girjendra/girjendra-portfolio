import "./About.css";

const highlights = [
  { value: "AI / ML", label: "Primary interest" },
  { value: "IIITDM", label: "Research experience" },
  { value: "760+", label: "DSA problems solved" },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-wrap">
        <div className="about-heading">
          <span className="section-kicker">A LITTLE ABOUT ME</span>
          <h2>Curiosity drives me.<br /><span>Code lets me build.</span></h2>
        </div>

        <div className="about-layout">
          <div className="about-photo-frame">
            <div className="about-photo-glow" />
            <img
              src="/images/girjendra-about.webp"
              alt="Girjendra Lodha"
              className="about-photo"
              loading="lazy"
            />
            <div className="about-photo-caption">
              <span className="about-live-dot" />
              <span>ALWAYS LEARNING, ALWAYS BUILDING</span>
            </div>
            <div className="about-photo-index">01 / THE PERSON BEHIND THE CODE</div>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I'm a Computer Science student specializing in AI/ML at
              Jaypee University of Engineering and Technology, Guna.
            </p>
            <p>
              I enjoy turning ideas into working software — from intelligent
              applications and computer-vision systems to tools that solve
              practical problems. I care about understanding how things work,
              learning continuously, and improving through consistent practice.
            </p>
            <p>
              My research internship at IIITDM Jabalpur gave me the opportunity
              to explore cybersecurity research and machine-learning approaches
              to network intrusion detection. Alongside research, I keep
              strengthening my foundations through data structures, algorithms,
              and hands-on projects.
            </p>
            <p className="about-note">
              My direction is simple: keep learning deeply, build responsibly,
              and create technology that is genuinely useful.
            </p>

            <div className="about-highlights">
              {highlights.map((item) => (
                <div className="about-highlight" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
