'use client'

import { FormEvent, useState } from 'react'
import { FaPhone } from 'react-icons/fa'
import { site } from '../data/site'
import { InstagramIcon, MailIcon } from './ContactIcons'
import { LinkedinIcon } from './Icons'

const methods = [
  { label: 'Instagram', value: '@chantl_shi', href: site.instagram, icon: InstagramIcon },
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: MailIcon },
  { label: 'LinkedIn', value: 'Chantal Uwimana', href: site.linkedin, icon: LinkedinIcon },
]

export function Contact() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setStatus('Please complete all fields correctly.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const result = await response.json()
      setStatus(result.message)
      if (response.ok) form.reset()
    } catch {
      setStatus('The message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return <main className="contact-page"><div className="container contact-layout">
    <section className="contact-introduction">
      <p>Get in touch</p>
      <h1>Let’s discuss your project.</h1>
      <span>Contact me about web, mobile, backend, cloud, DevOps, or AI-enabled software.</span>
      <div className="contact-methods">
        {methods.map(({ label, value, href, icon: Icon }) => <a href={href} key={label}><Icon/><span><small>{label}</small>{value}</span></a>)}
        {site.phone ? <a href={`tel:${site.phone}`}><FaPhone/><span><small>Phone</small>{site.phone}</span></a> : null}
      </div>
    </section>

    <form className="contact-form" onSubmit={submit} noValidate>
      <label>Name<input required minLength={2} name="name" autoComplete="name" /></label>
      <label>Email<input required type="email" name="email" autoComplete="email" /></label>
      <label>Subject<input required minLength={3} name="subject" /></label>
      <label>Message<textarea required minLength={10} rows={5} name="message" /></label>
      <button disabled={sending} type="submit">{sending ? 'Sending…' : 'Send message'}</button>
      <p aria-live="polite">{status}</p>
    </form>
  </div></main>
}
