import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AUTH_STORAGE_KEY, AuthProvider } from '../context/AuthContext'
import LoginPage from '../pages/LoginPage'

const DEMO_PHONE = '+254712345678'

function renderLogin() {
  return render(
    <AuthProvider>
      <MemoryRouter
        initialEntries={['/login']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<h1>Directory home</h1>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('LoginPage', () => {
  it('shows the phone field and the demo number', () => {
    renderLogin()

    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByText(DEMO_PHONE)).toBeInTheDocument()
  })

  it('shows a validation error and stays on the page for a bad format', async () => {
    const user = userEvent.setup()
    renderLogin()

    const input = screen.getByLabelText(/phone number/i)
    await user.type(input, '0712345678')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Start the number with +254.',
    )
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveFocus()
    expect(
      screen.queryByRole('heading', { name: 'Directory home' }),
    ).not.toBeInTheDocument()
  })

  it('rejects a correctly formatted number that is not the demo account', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.type(
      screen.getByLabelText(/phone number/i),
      '+254700000000',
    )
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByRole('alert')).toHaveTextContent('Invalid credentials')
    expect(
      screen.queryByRole('heading', { name: 'Directory home' }),
    ).not.toBeInTheDocument()
  })

  it('signs in with the demo number and redirects to the directory', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.click(
      screen.getByRole('button', { name: /use this number/i }),
    )
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(
      await screen.findByRole('heading', { name: 'Directory home' }),
    ).toBeInTheDocument()
    expect(window.localStorage.getItem(AUTH_STORAGE_KEY)).toBe(DEMO_PHONE)
  })
})
