import { useEffect, useMemo, useState } from 'react'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import SearchBar from '../components/SearchBar'
import UserCard from '../components/UserCard'
import { getUsers } from '../services/api'

export default function MainPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [requestKey, setRequestKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadUsers() {
      setLoading(true)
      setError('')

      try {
        const data = await getUsers()
        if (!ignore) setUsers(Array.isArray(data) ? data : [])
      } catch (requestError) {
        if (!ignore) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Could not load the directory. Please try again.',
          )
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadUsers()

    return () => {
      ignore = true
    }
  }, [requestKey])

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase()

    if (!term) return users

    return users.filter((user) =>
      [user.name, user.username, user.email].some((value) =>
        String(value || '')
          .toLowerCase()
          .includes(term),
      ),
    )
  }, [query, users])

  const hasSearch = Boolean(query.trim())

  return (
    <section aria-labelledby="directory-heading" aria-busy={loading}>
      <h1
        id="directory-heading"
        className="text-2xl font-semibold text-gray-900"
      >
        Directory
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Search for people by name, username or email.
      </p>

      {loading && (
        <div className="mt-6">
          <Loader label="Loading users..." />
        </div>
      )}

      {!loading && error && (
        <div className="mt-6">
          <ErrorMessage
            title="Could not load users"
            message={error}
            onRetry={() => setRequestKey((key) => key + 1)}
          />
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SearchBar value={query} onChange={setQuery} />
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-gray-500"
            >
              {hasSearch
                ? `Showing ${filteredUsers.length} of ${users.length} people`
                : `${users.length} ${
                    users.length === 1 ? 'person' : 'people'
                  } in the directory`}
            </p>
          </div>

          {users.length === 0 ? (
            <div className="mt-4 rounded-md border border-gray-200 bg-white p-8 text-center">
              <h2 className="text-base font-semibold text-gray-900">
                No users found
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                The directory is empty right now.
              </p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="mt-4 rounded-md border border-gray-200 bg-white p-8 text-center">
              <h2 className="text-base font-semibold text-gray-900">
                No results found
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                No one matches &ldquo;{query.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul className="mt-4 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {filteredUsers.map((user) => (
                <li key={user.id}>
                  <UserCard user={user} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
