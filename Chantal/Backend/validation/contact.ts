export type ContactInput = {
  name: string
  email: string
  subject: string
  message: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(input: unknown): ContactInput | null {
  if (!input || typeof input !== 'object') return null
  const value = input as Record<string, unknown>
  if (
    typeof value.name !== 'string' || value.name.trim().length < 2 ||
    typeof value.email !== 'string' || !emailPattern.test(value.email) ||
    typeof value.subject !== 'string' || value.subject.trim().length < 3 ||
    typeof value.message !== 'string' || value.message.trim().length < 10
  ) return null

  return {
    name: value.name.trim(),
    email: value.email.trim(),
    subject: value.subject.trim(),
    message: value.message.trim(),
  }
}
