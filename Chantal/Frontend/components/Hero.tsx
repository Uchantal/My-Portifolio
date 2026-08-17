import Image from 'next/image'
import Link from 'next/link'
import { GithubIcon, LinkedinIcon } from './Icons'
import { InstagramIcon } from './ContactIcons'
import { site } from '../data/site'

export function Hero() {
  return <section id="home" className="hero-editorial">
    <div className="container hero-editorial-grid">
      <div className="hero-name">
        <p>Chantal</p>
        <h1>Uwimana.</h1>
        <div className="hero-socials">
          <a href={site.github} aria-label="GitHub"><GithubIcon/></a>
          <a href={site.linkedin} aria-label="LinkedIn"><LinkedinIcon/></a>
          <a href={site.instagram} aria-label="Instagram"><InstagramIcon/></a>
        </div>
      </div>

      <div className="hero-portrait">
        <Image src="/chantal-profile.jpeg" alt="Chantal Uwimana, Full Stack Software Engineer" fill priority sizes="(max-width: 768px) 90vw, 440px" className="object-cover object-[center_20%]"/>
      </div>

      <div className="hero-introduction">
        <p className="hero-label">Introducing</p>
        <h2>Full Stack Software Engineer based in Rwanda.</h2>
        <p>{site.intro}</p>
        <div className="hero-actions">
          <Link href="/projects" className="hero-action-button">View my projects</Link>
          <Link href="/contact" className="hero-action-button">Contact me</Link>
        </div>
      </div>
    </div>
  </section>
}
