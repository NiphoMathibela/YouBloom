import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import MainPage from '../pages/MainPage'
import { API_BASE_URL } from '../services/api'

const USERS = [
  {
    id: 1,
    name: 'Ada Lovelace',
    username: 'ada',
    email: 'ada@example.com',
    address: { city: 'London' },
    company: { name: 'Analytical Engines' },
  },
  {
    id: 2,
    name: 'Grace Hopper',
    username: 'grace',
    email: 'grace@example.com',
    address: { city: 'New York' },
    company: { name: 'Compilers' },
  },
  {
    id: 3,
    name: 'Alan Turing',
    username: 'alan',
    email: 'alan@example.com',
    address: { city: 'London' },
    company: { name: 'Bletchley' },
  },
]

function jsonResponse(data) {
  return {
    ok: true,
    status: 200,
    json: async () => data,
  }
}

function renderPage() {
  return render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <MainPage />
    </MemoryRouter>,
  )
}

describe('MainPage', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('fetches the people and filters them as the user types', async () => {
    const user = userEvent.setup()
    fetchMock.mockResolvedValue(jsonResponse(USERS))

    renderPage()

    expect(
      await screen.findByRole('heading', { name: 'Ada Lovelace' }),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/users`)

    const search = screen.getByRole('searchbox', { name: /search people/i })
    await user.type(search, 'GRACE')

    expect(
      screen.getByRole('heading', { name: 'Grace Hopper' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Ada Lovelace' }),
    ).not.toBeInTheDocument()
    expect(screen.getByText('Showing 1 of 3 people')).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, 'nobody')

    expect(
      screen.getByRole('heading', { name: 'No results found' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(
      screen.getByRole('heading', { name: 'Ada Lovelace' }),
    ).toBeInTheDocument()
  })

  it('shows an error and retries the request', async () => {
    const user = userEvent.setup()
    fetchMock
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(jsonResponse(USERS))

    renderPage()

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(
      "We couldn't reach the directory. Check your connection and try again.",
    )

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(
      await screen.findByRole('heading', { name: 'Ada Lovelace' }),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
