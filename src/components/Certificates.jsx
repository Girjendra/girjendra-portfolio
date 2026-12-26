import "./Certificates.css";

const featured = [
  {
    title: "Python 3.x for Computer Vision",
    issuer: "Infosys",
    description: "A focused certification in using Python for computer-vision concepts and workflows.",
    mark: "CV",
    file: "/certificates/python-computer-vision.pdf",
  },
  {
    title: "Hands-on Deep Learning Training",
    issuer: "Infosys",
    description: "Training focused on deep-learning concepts and practical learning.",
    mark: "DL",
    file: "/certificates/deep-learning-training.pdf",
  },
  {
    title: "GeekStreak60 POTD Challenge",
    issuer: "GeeksforGeeks",
    description: "Completed the 60-day Problem of the Day challenge, demonstrating consistency in daily problem solving.",
    mark: "GFG",
    file: "/certificates/geekstreak60.pdf",
  },
  {
    title: "Dynamic Programming Camp",
    issuer: "AlgoUniversity",
    description: "Completed the camp under the mentorship of Manas Kumar Verma, covering Matrix Exponentiation and SQRT Decomposition.",
    mark: "DP",
    file: "/certificates/dynamic-programming-camp.pdf",
  },
  {
    title: "AI Tools & Claude Workshop",
    issuer: "be10x · June 7, 2026",
    description: "Workshop covering AI-assisted presentations, data analysis, coding and debugging.",
    mark: "AI",
    file: "/certificates/be10x-ai-tools-claude-workshop.pdf",
  },
];

const additional = [
  { title: "AI Tools and ChatGPT Workshop", issuer: "be10x · December 20, 2026", file: "/certificates/be10x-ai-tools-chatgpt-workshop.pdf", tag: "AI workshop" },
  { title: "Basics of Python", issuer: "Infosys", file: "/certificates/basics-of-python.pdf", tag: "Python" },
  { title: "Python Foundation Certification", issuer: "Infosys", file: "/certificates/python-foundation.pdf", tag: "Python" },
  { title: "Hands-On Computer Vision with PyTorch 1.x", issuer: "Infosys", file: "/certificates/pytorch-computer-vision.pdf", tag: "PyTorch" },
];

function PdfLink({ file, children = "Open PDF" }) {
  return <a className="certificate-pdf-link" href={file} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

export default function Certificates() {
  return (
    <section id="certificates" className="certificates-section">
      <div className="certificates-wrap">
        <header className="certificates-heading">
          <span>LEARNING MILESTONES</span>
          <h2>Proof of <em>progress.</em></h2>
          <p>Selected achievements, workshops and certifications from continuous learning.</p>
        </header>

        <div className="certificates-grid">
          {featured.map((certificate) => (
            <article className="certificate-card" key={certificate.title}>
              <div className="certificate-art" aria-hidden="true">
                <span>{certificate.mark}</span>
                <small>VERIFIED LEARNING</small>
              </div>
              <div className="certificate-copy">
                <span>{certificate.issuer}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.description}</p>
                <PdfLink file={certificate.file}>View certificate PDF</PdfLink>
              </div>
            </article>
          ))}
        </div>

        <div className="additional-certificates">
          <div className="additional-certificates-heading">
            <div><span>MORE TO EXPLORE</span><h3>Additional learning</h3></div>
            <p>Workshops and course certifications</p>
          </div>
          <ul>
            {additional.map((certificate) => (
              <li key={certificate.title}>
                <div><strong>{certificate.title}</strong><span>{certificate.issuer}</span></div>
                <span className="certificate-tag">{certificate.tag}</span>
                <PdfLink file={certificate.file}>PDF</PdfLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
