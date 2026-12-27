import { lazy, Suspense } from "react";
import "./Hero.css";

const HeroScene = lazy(() => import("./HeroScene"));
const focusAreas = ["Machine Learning", "Computer Vision", "Software Development", "Problem Solving"];

export default function Hero() {
  return (
    <section id="home" className="hero-shell">
      <div className="hero-grid-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span /> COMPUTER SCIENCE · AI / ML</p>
          <h1>Hi, I'm <span>Girjendra.</span></h1>
          <h2>Turning Ideas into Intelligence with <span>AI &amp; Code.</span></h2>
          <p className="hero-description">
            I'm an AI/ML developer exploring machine learning, computer vision,
            and intelligent systems, while strengthening my software development
            and problem-solving skills.
          </p>
          <div className="hero-focus">
            {focusAreas.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="hero-actions">
            <a className="hero-primary" href="#projects">Explore my work <span>↗</span></a>
            <a className="hero-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">Download resume <span>↓</span></a>
          </div>
          <div className="hero-social-proof">
            <span className="social-line" />
            <span>RESEARCH · BUILD · LEARN · REPEAT</span>
          </div>
        </div>
        <div className="hero-visual">
          <Suspense fallback={
            <div className="scene-loading-preview" aria-label="Loading interactive workspace">
              <div className="loading-monitor">
                <div className="loading-monitor-top"><i/><i/><i/><span>girjendra.dev / workspace</span></div>
                <strong>Hey, welcome! 👋</strong>
                <b>Ideas are meant to be built.</b>
                <em>Curious mind. Developer mindset.</em>
                <small>Exploring AI · Building projects · Solving problems</small>
                <div className="loading-monitor-footer">● ALWAYS LEARNING <span>AI / CODE / CREATE</span></div>
              </div>
            </div>
          }>
            <HeroScene />
          </Suspense>
          <div className="hero-orbit orbit-one" aria-hidden="true" />
          <div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="hero-profile">
            <img src="/images/profile1.png" alt="Girjendra Lodha" />
            <span>GIRJENDRA LODHA</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#about"><span/> SCROLL TO EXPLORE</a>
    </section>
  );
}
