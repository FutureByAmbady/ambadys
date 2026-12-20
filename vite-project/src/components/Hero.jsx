import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Hero({ portfolio }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const displayName = portfolio.name.replace(/^Hi,?\s*I['’]m\s*/i, '')

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-layout">
        <Reveal className="hero-copy">
          <p className="availability"><span className="availability-dot" />{portfolio.eyebrow}</p>
          <h1 id="hero-title">Hi, I&apos;m <span>{displayName}</span></h1>
          <p className="hero-role">{portfolio.roles[0]} <b>/</b> {portfolio.roles[1]}</p>
          <p className="hero-description">{portfolio.heroDescription}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View Projects <Icon name="arrow" /></a>
            <a className="button button-secondary" href="/assets/AMBADY-S-Resume.pdf" download><Icon name="download" /> Download Resume</a>
          </div>
          <div className="social-links" aria-label="Social links">
            {portfolio.socials.map((social) => (
              <a key={social.label} href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noreferrer' : undefined} aria-label={social.label}>
                <Icon name={social.icon} />
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={160}>
          <div className="portrait-wrap">
            <div className="portrait-glow" />
            {!imageLoaded && (
              <div className="portrait-loader" aria-live="polite">
                <div className="portrait-loader-ring" aria-hidden="true" />
                <span className="portrait-loader-text">Wait, I&apos;m coming...</span>
              </div>
            )}
            <img
              src="/assets/myimage.png"
              alt={`${portfolio.name} portrait`}
              className={`portrait ${imageLoaded ? 'is-loaded' : 'is-loading'}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
            />
            <div className="floating-card floating-card-top"><span className="floating-icon"><Icon name="robot" /></span><span><small>Focus</small><strong>Robotics + AI</strong></span></div>
            <div className="floating-card floating-card-bottom"><span className="floating-icon"><Icon name="code" /></span><span><small>Core Stack</small><strong>ROS2 · Edge AI · Web</strong></span></div>
          </div>
        </Reveal>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span /> Scroll to explore</a>
    </section>
  )
}
