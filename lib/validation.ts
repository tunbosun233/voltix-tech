export interface ValidationErrors {
  [key: string]: string
}

export function validateEmail(email: string): string | null {
  if (!email) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email'
  return null
}

export function validateName(name: string): string | null {
  if (!name) return 'Name is required'
  if (name.length < 2) return 'Name must be at least 2 characters'
  if (name.length > 100) return 'Name must not exceed 100 characters'
  return null
}

export function validateMessage(message: string): string | null {
  if (!message) return 'Message is required'
  if (message.length < 10) return 'Message must be at least 10 characters'
  if (message.length > 5000) return 'Message must not exceed 5000 characters'
  return null
}

export function validatePhone(phone: string): string | null {
  if (!phone) return 'Phone number is required'
  if (!/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/im.test(phone)) {
    return 'Please enter a valid phone number'
  }
  return null
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  honeypot?: string
}

export function validateContactForm(data: ContactFormData): ValidationErrors {
  const errors: ValidationErrors = {}

  const nameError = validateName(data.name)
  if (nameError) errors.name = nameError

  const emailError = validateEmail(data.email)
  if (emailError) errors.email = emailError

  const phoneError = validatePhone(data.phone)
  if (phoneError) errors.phone = phoneError

  const messageError = validateMessage(data.message)
  if (messageError) errors.message = messageError

  // Honeypot check (spam prevention)
  if (data.honeypot && data.honeypot.length > 0) {
    return { form: 'Invalid form submission' }
  }

  return errors
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 5000)
}
