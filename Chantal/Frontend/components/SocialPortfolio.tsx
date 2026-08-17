import Image from 'next/image'
import { site } from '../data/site'
import { LinkedinIcon } from './Icons'
import { FacebookIcon, InstagramIcon, MailIcon, WhatsappIcon } from './ContactIcons'

const technologies = ['TypeScript and JavaScript', 'Python', 'Dart', 'C++']
const frameworks = ['React and Next.js', 'Node.js and Express', 'Flutter', 'Django and Rails']
const databases = ['PostgreSQL', 'MySQL', 'MongoDB']
const cloudAndDevOps = ['Docker', 'Git and GitHub', 'CI/CD', 'AWS and Microsoft Azure']
const aiIntegration = ['AI and LLM APIs', 'Generative AI features']

const contacts = [
  { label: 'Instagram', href: site.instagram, icon: InstagramIcon },
  { label: 'Facebook', href: site.facebook, icon: FacebookIcon },
  { label: 'LinkedIn', href: site.linkedin, icon: LinkedinIcon },
  { label: 'WhatsApp', href: site.whatsapp, icon: WhatsappIcon },
  { label: 'Email', href: `mailto:${site.email}`, icon: MailIcon },
]

export function SocialPortfolio() {
  return <main className="social-page">
    <article className="story-card">
      <header className="story-header">
        <div className="story-mark">C</div>
        <div><p className="story-name">Chantal</p><p className="story-role">Full Stack Software Engineer</p></div>
      </header>

      <div className="story-photo">
        <Image src="/chantal-profile.jpeg" alt="Chantal, Full Stack Software Engineer" fill priority sizes="430px" className="object-cover object-[center_22%]" />
        <div className="story-photo-shade" />
        <p className="story-photo-label">Web&nbsp;&nbsp; Mobile&nbsp;&nbsp; Backend</p>
      </div>

      <section className="story-copy">
        <p className="story-intro">Hello, I’m Chantal</p>
        <h1>I build modern websites and mobile applications.</h1>
        <p className="story-summary">I develop complete digital products, including interfaces, APIs, databases, cloud deployment, and AI features.</p>
      </section>

      <section className="story-stack" aria-label="Technologies and tools">
        <div className="story-list"><p>Languages</p><ul>{technologies.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="story-list"><p>Frameworks</p><ul>{frameworks.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="story-list"><p>Databases</p><ul>{databases.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="story-list"><p>Cloud and DevOps</p><ul>{cloudAndDevOps.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="story-list story-list-wide"><p>AI Integration</p><ul>{aiIntegration.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>

      <footer className="story-contact">
        <p>Let’s connect</p>
        <div>{contacts.map(({ label, href, icon: Icon }) => <a href={href} aria-label={label} title={label} key={label}><Icon className="size-5" /></a>)}</div>
      </footer>
    </article>
  </main>
}
