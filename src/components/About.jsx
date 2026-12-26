import "./About.css";

const highlights = [
  { value: "1,200+", label: "DSA problems solved" },
  { value: "40+", label: "Coding contests" },
  { value: "5G IDS", label: "Research focus" },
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
            <img src="/images/girjendra-about.webp" alt="Girjendra Lodha" className="about-photo" loading="lazy" />
            <div className="about-photo-caption"><span className="about-live-dot" /><span>ALWAYS LEARNING, ALWAYS BUILDING</span></div>
            <div className="about-photo-index">01 / THE PERSON BEHIND THE CODE</div>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I'm a B.Tech Computer Science student specializing in AI/ML at
              Jaypee University of Engineering and Technology, Guna (JUET '28).
            </p>
            <p>
              I enjoy solving challenging problems and building practical
              software. My work spans machine learning, computer vision,
              full-stack applications, and Android development. I've solved
              1,200+ Data Structures and Algorithms problems and participated
              in 40+ coding contests, continually sharpening my problem-solving
              skills through practice and competition.
            </p>
            <p>
              I completed a research internship at IIITDM Jabalpur, exploring
              cybersecurity research and machine-learning approaches to 5G
              network intrusion detection, including GAN-based adversarial methods and recovery. I also built an
              academic AI and IoT industrial-safety prototype that combines
              computer vision, sensor integration, and a web dashboard.
            </p>
            <p className="about-note">
              I'm focused on learning deeply, building consistently, and
              turning technical ideas into useful solutions.
            </p>
            <div className="about-highlights">
              {highlights.map((item) => (
                <div className="about-highlight" key={item.label}>
                  <strong>{item.value}</strong><span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
