import { NextResponse } from 'next/server'
import { deliverContactMessage } from '../../../Backend/services/contact'
import { validateContact } from '../../../Backend/validation/contact'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  const contact = validateContact(body)
  if (!contact) {
    return NextResponse.json({ message: 'Please check the submitted information.' }, { status: 422 })
  }

  await deliverContactMessage(contact)
  return NextResponse.json({ message: 'Thanks! Your message was received.' })
}
