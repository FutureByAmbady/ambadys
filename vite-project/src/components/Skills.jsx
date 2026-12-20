import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading eyebrow="My toolkit" title="Technical proficiency" description="Tools and technologies I use to move from a first idea to a working system." />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.title} delay={index * 60}>
              <article className={`skill-card skill-${skill.color}`}>
                <div className="skill-card-heading"><span className="skill-icon"><Icon name={skill.icon} /></span><h3>{skill.title}</h3></div>
                <div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
