import Icon from './Icon'
import Reveal from './Reveal'

export default function Experience({ portfolio }) {
  return (
    <section id="experience" className="section section-muted">
      <div className="container experience-grid">
        <Reveal>
          <div className="section-inline-heading"><span className="section-icon"><Icon name="tools" /></span><div><span className="section-eyebrow">My journey</span><h2>Experience</h2></div></div>
          <div className="timeline">{portfolio.experience.map((item) => <article className="timeline-item" key={`${item.company}-${item.date}`}><span className="timeline-dot" /><span className="timeline-date">{item.date}</span>{item.category && <span className="timeline-category">{item.category}</span>}<h3>{item.title}</h3><p className="timeline-company">{item.company}</p><p>{item.description}</p></article>)}</div>
        </Reveal>
        <Reveal delay={120}>
          <div className="section-inline-heading"><span className="section-icon section-icon-cyan"><Icon name="brain" /></span><div><span className="section-eyebrow">Learning in public</span><h2>Education</h2></div></div>
          <article className="education-card"><div className="education-top"><div><h3>{portfolio.education.degree}</h3><p>{portfolio.education.institution}</p></div><span>{portfolio.education.period}</span></div><p>{portfolio.education.description}</p></article>
          <div className="certifications"><h3>Certifications</h3><ul>{portfolio.certifications.map((certification) => <li key={certification}><Icon name="check" />{certification}</li>)}</ul></div>
        </Reveal>
      </div>
    </section>
  )
}
