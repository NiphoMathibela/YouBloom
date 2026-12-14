export function validatePhone(value) {
  const phone = typeof value === 'string' ? value.trim() : ''

  if (!phone) return 'Enter your phone number.'
  if (!phone.startsWith('+254')) return 'Start the number with +254.'
  if (phone.length !== 13) return 'Use +254 followed by 9 digits.'
  if (!/^\d{9}$/.test(phone.slice(4))) return 'Use digits only after +254.'

  return ''
}
