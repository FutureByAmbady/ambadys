import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 70}>
      <article className="project-card">
        <div className="project-image-wrap">
          <img src={project.image} alt={project.alt} />
          <span className="project-category">{project.category}</span>
        </div>
        <div className="project-content">
          <h3>{project.title}</h3>
          <p className="project-summary">{project.description}</p>
          <div className="project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="project-hover-sheet">
          <span className="project-back-eyebrow">{project.category}</span>
          <h3>{project.title}</h3>
          <p className="project-back-desc">{project.description}</p>
          <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {project.href ? (
            <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
              {project.linkLabel} <Icon name="arrowUp" />
            </a>
          ) : (
            <span className="project-link">{project.linkLabel}</span>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects that ship ideas" description="A selection of robotics, AI, embedded, and web projects built to turn technical ideas into useful experiences." />
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
      </div>
    </section>
  )
}
