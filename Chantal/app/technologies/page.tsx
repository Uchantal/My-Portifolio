import type { IconType } from 'react-icons'
import { FaBrain, FaCloud, FaCode, FaDatabase, FaMobileAlt, FaServer } from 'react-icons/fa'

const groups: { title: string; summary: string; icon: IconType }[] = [
  { title: 'Frontend', summary: 'React, Next.js, TypeScript, JavaScript, Tailwind CSS', icon: FaCode },
  { title: 'Backend', summary: 'Node.js, Express, Python, Django, Ruby on Rails, REST APIs', icon: FaServer },
  { title: 'Databases', summary: 'PostgreSQL, MySQL, MongoDB, SQLite, Azure Cosmos DB', icon: FaDatabase },
  { title: 'Mobile', summary: 'Flutter, Dart, BLoC, responsive cross-platform applications', icon: FaMobileAlt },
  { title: 'Cloud and DevOps', summary: 'Docker, GitHub Actions, Terraform, Ansible, AWS, Azure, DigitalOcean, Nginx', icon: FaCloud },
  { title: 'AI Integration', summary: 'Google Gemini, OpenRouter, LLM APIs, AI-enabled product features', icon: FaBrain },
]

export default function TechnologiesPage() {
  return <main className="technologies-page"><div className="container">
    <header className="technologies-heading">
      <p>Technical profile</p>
      <h1>Technologies</h1>
      <span>A focused stack for engineering modern web, mobile, cloud, and AI-enabled products.</span>
    </header>
    <div className="technology-rows">
      {groups.map(({ title, summary, icon: Icon }, index) => <section key={title}>
        <div className="technology-category-icon"><Icon aria-hidden="true" /></div>
        <p>0{index + 1}</p>
        <h2>{title}</h2>
        <span>{summary}</span>
      </section>)}
    </div>
  </div></main>
}
