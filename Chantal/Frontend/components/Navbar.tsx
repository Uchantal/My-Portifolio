'use client'
import { useState } from 'react'
import Link from 'next/link'
import { GithubIcon, LinkedinIcon } from './Icons'
import { site } from '../data/site'

const links = ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Education', 'Contact']
export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95">
    <div className="container flex h-20 items-center justify-between">
      <Link href="/#home" className="flex items-center gap-3 font-display text-lg font-bold"><span className="grid size-9 place-items-center rounded-full bg-accent text-ink">C</span>CHANTAL</Link>
      <nav className="hidden items-center gap-6 lg:flex">{links.map(x => <Link key={x} href={`/#${x.toLowerCase()}`} className="nav-link">{x}</Link>)}</nav>
      <div className="hidden items-center gap-4 lg:flex"><a className="social" href={site.github} aria-label="GitHub"><GithubIcon /></a><a className="social" href={site.linkedin} aria-label="LinkedIn"><LinkedinIcon /></a></div>
      <button className="text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? '×' : '☰'}</button>
    </div>
    {open && <nav className="container flex flex-col border-t border-white/10 py-4 lg:hidden">{links.map(x => <Link onClick={() => setOpen(false)} key={x} href={`/#${x.toLowerCase()}`} className="py-3 text-sm uppercase tracking-widest">{x}</Link>)}</nav>}
  </header>
}
