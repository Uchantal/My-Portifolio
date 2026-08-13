import type { ContactInput } from '../validation/contact'

export async function deliverContactMessage(message: ContactInput) {
  // Connect Resend, SendGrid, Nodemailer, or another provider here.
  // Keeping delivery behind a service makes the API route provider-independent.
  console.info('Validated portfolio contact request', {
    name: message.name,
    email: message.email,
    subject: message.subject,
  })
}
