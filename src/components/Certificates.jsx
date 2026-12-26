import "./Certificates.css";

const certificates = [
  {
    title: "GeekStreak60 POTD Challenge",
    issuer: "GeeksforGeeks",
    description: "Recognition for completing the 60-day Problem of the Day challenge.",
    href: "https://media.geeksforgeeks.org/auth-certificates/1779215400/433f1e19ad865be0a64a86f85e8b8b10.png",
    action: "View certificate",
    available: true,
    mark: "GFG",
  },
  {
    title: "Dynamic Programming Camp",
    issuer: "Dynamic Programming Camp",
    description: "Certificate image is being moved to the portfolio so it can be displayed reliably.",
    href: null,
    action: null,
    available: false,
    mark: "DP",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="certificates-section">
      <div className="certificates-wrap">
        <header className="certificates-heading">
          <span>LEARNING MILESTONES</span>
          <h2>Proof of <em>progress.</em></h2>
          <p>Certificates earned through focused learning and consistent effort.</p>
        </header>
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.title}>
              <div className="certificate-art">
                <span>{certificate.mark}</span>
                <small>{certificate.available ? "CERTIFICATE" : "CERTIFICATE FILE NEEDED"}</small>
              </div>
              <div className="certificate-copy">
                <span>{certificate.issuer}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.description}</p>
                {certificate.available ? (
                  <a href={certificate.href} target="_blank" rel="noreferrer">{certificate.action} ↗</a>
                ) : (
                  <span className="certificate-pending">Preview pending upload</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
