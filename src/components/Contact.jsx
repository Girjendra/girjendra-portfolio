import "./Contact.css";

const links = [
  { label: "Email", value: "shivaji12889@gmail.com", href: "mailto:shivaji12889@gmail.com", mark: "@" },
  { label: "GitHub", value: "github.com/Girjendra", href: "https://github.com/Girjendra", mark: "GH" },
  { label: "LinkedIn", value: "linkedin.com/in/girjendra", href: "https://www.linkedin.com/in/girjendra/", mark: "in" },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrap">
        <span className="contact-kicker">HAVE SOMETHING IN MIND?</span>
        <h2>Let's build something <em>meaningful.</em></h2>
        <p className="contact-intro">I'm open to conversations about technology, research, collaboration and opportunities to learn and contribute.</p>
        <div className="contact-links">
          {links.map((link) => <a key={link.label} href={link.href} target={link.label === "Email" ? undefined : "_blank"} rel={link.label === "Email" ? undefined : "noreferrer"}><span className="contact-mark">{link.mark}</span><span><small>{link.label}</small><strong>{link.value}</strong></span><b>↗</b></a>)}
        </div>
        <a className="contact-resume" href="/resume.pdf" target="_blank" rel="noreferrer">View my resume <span>↗</span></a>
      </div>
    </section>
  );
}
