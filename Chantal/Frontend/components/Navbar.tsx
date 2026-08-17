'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { GithubIcon, LinkedinIcon } from './Icons'
import { InstagramIcon } from './ContactIcons'
import { site } from '../data/site'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'Projects', href: '/projects' },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/contact' },
]
export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  if (pathname === '/status') return null
  return <header className="absolute inset-x-0 top-0 z-50 text-ink">
    <div className="container flex h-20 items-center justify-between">
      <Link href="/#home" className="flex items-center gap-2 font-display text-lg font-bold"><span className="grid size-9 place-items-center rounded-full bg-ink text-sm text-accent">CU</span></Link>
      <nav className="hidden items-center gap-7 lg:flex">{links.map(x => <Link key={x.label} href={x.href} className="nav-link">{x.label}</Link>)}</nav>
      <div className="hidden items-center gap-4 lg:flex"><a className="light-social" href={site.github} aria-label="GitHub"><GithubIcon /></a><a className="light-social" href={site.linkedin} aria-label="LinkedIn"><LinkedinIcon /></a><a className="light-social" href={site.instagram} aria-label="Instagram"><InstagramIcon /></a></div>
      <button className="text-2xl text-accent lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? '×' : '☰'}</button>
    </div>
    {open && <nav className="container flex flex-col bg-[#f5f0e4] py-4 lg:hidden">{links.map(x => <Link onClick={() => setOpen(false)} key={x.label} href={x.href} className="py-3 text-sm font-extrabold uppercase tracking-widest text-accent">{x.label}</Link>)}</nav>}
  </header>
}
