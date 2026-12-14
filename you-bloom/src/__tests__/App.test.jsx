import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { AUTH_STORAGE_KEY } from '../context/AuthContext'

function visit(path) {
  window.history.replaceState({}, '', path)
}

afterEach(() => {
  visit('/')
})

describe('App routes', () => {
  it('shows the not-found page for an unknown path', () => {
    visit('/this-page-does-not-exist')

    render(<App />)

    expect(
      screen.getByRole('heading', { name: /page not found/i }),
    ).toBeInTheDocument()
  })

  it('redirects a signed-in visitor away from /login', async () => {
    window.localStorage.setItem(AUTH_STORAGE_KEY, '+254712345678')
    visit('/login')
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [],
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<App />)

    expect(
      await screen.findByRole('heading', { name: 'Directory', level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: /sign in to the directory/i }),
    ).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalled()
  })
})
