import type { Metadata } from 'next'
import { SocialPortfolio } from '../../Frontend/components/SocialPortfolio'

export const metadata: Metadata = {
  title: 'Chantal | Social Portfolio',
  description: 'A compact social portfolio for Chantal, Full Stack Software Engineer.',
}

export default function StatusPage() {
  return <SocialPortfolio />
}
