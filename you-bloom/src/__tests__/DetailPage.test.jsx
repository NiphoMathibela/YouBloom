import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import DetailPage from '../pages/DetailPage'
import { API_BASE_URL } from '../services/api'

const USER = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'Sincere@april.biz',
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
  address: {
    street: 'Kulas Light',
    suite: 'Apt. 556',
    city: 'Gwenborough',
    zipcode: '92998-3874',
    geo: { lat: '-37.3159', lng: '81.1496' },
  },
  company: {
    name: 'Romaguera-Crona',
    catchPhrase: 'Multi-layered client-server neural-net',
    bs: 'harness real-time e-markets',
  },
}

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  }
}

function renderDetail(id = '1') {
  return render(
    <MemoryRouter
      initialEntries={[`/users/${id}`]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/users/:id" element={<DetailPage />} />
        <Route path="/" element={<h1>Directory home</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('DetailPage', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('fetches and shows the full profile', async () => {
    fetchMock.mockResolvedValue(jsonResponse(USER))

    renderDetail()

    expect(
      await screen.findByRole('heading', { name: 'Leanne Graham', level: 1 }),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/users/1`)
    expect(screen.getByText('@Bret · Romaguera-Crona')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Sincere@april.biz' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /1-770-736-8031/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'hildegard.org' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Kulas Light/)).toBeInTheDocument()
    expect(screen.getByText(/Apt\. 556/)).toBeInTheDocument()
    expect(screen.getByText(/Gwenborough 92998-3874/)).toBeInTheDocument()
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument()
    expect(
      screen.getByText(/Multi-layered client-server neural-net/),
    ).toBeInTheDocument()
    expect(
      screen.getByText('harness real-time e-markets', { exact: false }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /back to list/i })).toHaveAttribute(
      'href',
      '/',
    )
  })

  it('shows the user-not-found state for an empty response', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}))

    renderDetail('123')

    expect(await screen.findByText('User not found')).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Leanne Graham' }),
    ).not.toBeInTheDocument()
  })

  it('shows the user-not-found state for a 404 response', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 404))

    renderDetail('999')

    expect(await screen.findByText('User not found')).toBeInTheDocument()
  })

  it('shows an error and retries the request', async () => {
    const user = userEvent.setup()
    fetchMock
      .mockResolvedValueOnce(jsonResponse({}, 500))
      .mockResolvedValueOnce(jsonResponse(USER))

    renderDetail()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The server returned an error (500). Please try again.',
    )

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(
      await screen.findByRole('heading', { name: 'Leanne Graham', level: 1 }),
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
