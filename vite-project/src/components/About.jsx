import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About({ portfolio }) {
  return (
    <section id="about" className="section section-muted">
      <div className="container">
        <SectionHeading eyebrow="Get to know me" title="Bridging hardware and intelligence." description="I enjoy turning complex technical problems into systems people can understand and use." />
        <div className="about-grid">
          <Reveal className="about-copy">
            {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="stat-row">
              {portfolio.stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            </div>
          </Reveal>
          <Reveal className="focus-panel" delay={120}>
            <span className="panel-kicker">Core focus areas</span>
            <ul>{portfolio.focusAreas.map((area) => <li key={area}><span className="check-icon"><Icon name="check" /></span>{area}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
