type IconProps = { className?: string }

export function InstagramIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
}

export function FacebookIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.4V6.8c0-.8.5-1 1-1h2.8V2.1L14.6 2C11.4 2 10 3.9 10 6.4v2H7v4h3V22h4v-9.6h3.4l.6-4H14Z"/></svg>
}

export function WhatsappIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.4 11.7a8.4 8.4 0 0 1-12.5 7.4L3 20.4l1.3-4.7a8.4 8.4 0 1 1 16.1-4Z"/><path d="M8.1 7.5c.2-.4.4-.4.7-.4h.4c.2 0 .3 0 .5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.1.4 0 .6.7 1.3 1.7 2.3 3 2.9.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.5-1 2.1-.6.5-1.4.8-2.3.6-1.2-.2-2.8-.8-4.7-2.5-2.2-2-3.5-4.3-3.6-5.7 0-.8.2-1.2.6-1.5Z"/></svg>
}

export function MailIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
}
