import { Hero } from '../Frontend/components/Hero'
import { careerHighlights, education } from '../Frontend/data/site'

export default function Home() {
  return <main><Hero /><section id="education" className="home-education"><div className="container home-education-layout">
    <div className="education-copy"><p>Education</p><h2>{education[0].degree}</h2><span>{education[0].university}<br/>{education[0].location}</span></div>
    <div className="career-highlights">{careerHighlights.map(item => <article key={item.label}><strong>{item.value}</strong><h3>{item.label}</h3><p>{item.detail}</p></article>)}</div>
  </div></section></main>
}
