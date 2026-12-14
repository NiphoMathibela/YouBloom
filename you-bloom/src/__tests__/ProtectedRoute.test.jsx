import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ProtectedRoute from '../components/ProtectedRoute'
import { AUTH_STORAGE_KEY, AuthProvider } from '../context/AuthContext'

function renderProtectedRoute() {
  return render(
    <AuthProvider>
      <MemoryRouter
        initialEntries={['/']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/login" element={<h1>Login screen</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<h1>Private directory</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('ProtectedRoute', () => {
  it('redirects a signed-out visitor to the login page', () => {
    renderProtectedRoute()

    expect(
      screen.getByRole('heading', { name: 'Login screen' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Private directory' }),
    ).not.toBeInTheDocument()
  })

  it('keeps a stored session open after a refresh', () => {
    window.localStorage.setItem(AUTH_STORAGE_KEY, '+254712345678')

    renderProtectedRoute()

    expect(
      screen.getByRole('heading', { name: 'Private directory' }),
    ).toBeInTheDocument()
  })

  it('logs out from the navbar and returns to login', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(AUTH_STORAGE_KEY, '+254712345678')

    renderProtectedRoute()

    await user.click(screen.getByRole('button', { name: /log out/i }))

    expect(
      await screen.findByRole('heading', { name: 'Login screen' }),
    ).toBeInTheDocument()
    expect(window.localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull()
  })
})
