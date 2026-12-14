import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validatePhone } from '../utils/validators'

const DEMO_PHONE = '+254712345678'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const message = validatePhone(phone)

    if (message) {
      setError(message)
      inputRef.current?.focus()
      return
    }

    const normalisedPhone = phone.trim()

    if (normalisedPhone !== DEMO_PHONE) {
      setError('Invalid credentials')
      inputRef.current?.focus()
      return
    }

    login(normalisedPhone)
    navigate('/', { replace: true })
  }

  function handlePhoneChange(event) {
    setPhone(event.target.value)
    if (error) setError('')
  }

  function fillDemoNumber() {
    setPhone(DEMO_PHONE)
    setError('')
    inputRef.current?.focus()
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-sm">
        <p className="text-center text-lg font-semibold text-gray-900">
          YouBloom
        </p>

        <div className="mt-6 rounded-md border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900">Sign in</h1>
          <p className="mt-1 text-sm text-gray-600">
            Use the demo phone number to open the directory.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone number
            </label>
            <input
              ref={inputRef}
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              autoCapitalize="off"
              spellCheck="false"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="+254712345678"
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? 'phone-error' : 'phone-hint'}
              className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 ${
                error
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
              }`}
            />

            {error ? (
              <p
                id="phone-error"
                role="alert"
                aria-live="assertive"
                className="mt-2 text-sm text-red-600"
              >
                {error}
              </p>
            ) : (
              <p id="phone-hint" className="mt-2 text-xs text-gray-500">
                Format: +254712345678
              </p>
            )}

            <button
              type="submit"
              className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 rounded-md bg-gray-50 p-3">
            <p className="text-sm text-gray-600">
              Demo number:{' '}
              <span className="font-mono text-gray-900">{DEMO_PHONE}</span>
            </p>
            <button
              type="button"
              onClick={fillDemoNumber}
              className="mt-2 rounded-sm text-sm font-medium text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Use this number
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
