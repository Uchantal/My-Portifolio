import Image from 'next/image'
import Link from 'next/link'
import { projects } from '../../Frontend/data/projects'

export default function ProjectsPage() {
  return <main className="projects-index"><div className="container">
    <header className="projects-heading"><p>Selected work</p><h1>Projects</h1><span>Web, mobile, education, transport, civic technology, and agriculture.</span></header>
    <div className="projects-list">{projects.map((project, index) => <article className={`project-row ${project.image ? '' : 'project-row-text'}`} key={project.slug}>
      {project.image ? <Link href={`/projects/${project.slug}`} className="project-row-image"><Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover" /></Link> : null}
      <div><p className="project-number">0{index + 1}</p><h2>{project.name}</h2>{project.slug === 'digital-creative-infrastructure-platform' && <strong>CEO and Full Stack Software Engineer</strong>}<p className="project-summary">{project.summary}</p>{project.collaborators?.length ? <p className="project-collaborators"><b>Collaborators:</b> {project.collaborators.join(', ')}</p> : null}<div className="project-links"><Link href={`/projects/${project.slug}`}>Project details</Link>{project.github && <a href={project.github}>GitHub</a>}{project.live && <a href={project.live}>Live application</a>}</div></div>
    </article>)}</div>
  </div></main>
}
