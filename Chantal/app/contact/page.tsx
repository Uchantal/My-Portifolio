import type { Metadata } from 'next'
import { Contact } from '../../Frontend/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Chantal Uwimana',
  description: 'Contact Chantal Uwimana about full stack software engineering projects.',
}

export default function ContactPage() {
  return <Contact />
}
