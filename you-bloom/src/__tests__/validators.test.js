import { describe, expect, it } from 'vitest'
import { validatePhone } from '../utils/validators'

describe('validatePhone', () => {
  it('accepts a complete phone number', () => {
    expect(validatePhone('+254712345678')).toBe('')
  })

  it('requires a value', () => {
    expect(validatePhone('')).toBe('Enter your phone number.')
    expect(validatePhone('   ')).toBe('Enter your phone number.')
  })

  it('requires the +254 prefix', () => {
    expect(validatePhone('0712345678')).toBe('Start the number with +254.')
  })

  it('rejects a number that is too short', () => {
    expect(validatePhone('+254712345')).toBe('Use +254 followed by 9 digits.')
  })

  it('rejects non-digit characters', () => {
    expect(validatePhone('+25471234567a')).toBe(
      'Use digits only after +254.',
    )
  })
})
