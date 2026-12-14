import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { getUserById } from '../services/api'

function toWebsiteUrl(website) {
  if (!website) return ''
  return /^https?:\/\//i.test(website) ? website : `https://${website}`
}

function BackLink() {
  return (
    <Link
      to="/"
      className="rounded-sm text-sm font-medium text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      Back to list
    </Link>
  )
}

export default function DetailPage() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [requestKey, setRequestKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadUser() {
      setLoading(true)
      setError('')
      setNotFound(false)
      setUser(null)

      try {
        const data = await getUserById(id)

        if (ignore) return

        if (
          !data ||
          typeof data !== 'object' ||
          Array.isArray(data) ||
          Object.keys(data).length === 0
        ) {
          setNotFound(true)
          return
        }

        setUser(data)
      } catch (requestError) {
        if (ignore) return

        if (requestError?.status === 404) {
          setNotFound(true)
        } else {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Could not load this profile. Please try again.',
          )
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadUser()

    return () => {
      ignore = true
    }
  }, [id, requestKey])

  if (loading) {
    return (
      <div>
        <BackLink />
        <div className="mt-4">
          <Loader label="Loading profile..." />
        </div>
      </div>
    )
  }

  if (notFound) {
    return (
      <div>
        <BackLink />
        <div className="mt-4 rounded-md border border-gray-200 bg-white p-8 text-center">
          <h1 className="text-xl font-semibold text-gray-900">
            User not found
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            The profile may have been removed, or the link might be wrong.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-sm text-sm font-medium text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Back to the directory
          </Link>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <BackLink />
        <div className="mt-4">
          <ErrorMessage
            title="Could not load profile"
            message={error}
            onRetry={() => setRequestKey((key) => key + 1)}
          />
        </div>
      </div>
    )
  }

  if (!user) return null

  const address = user.address || {}
  const company = user.company || {}
  const websiteUrl = toWebsiteUrl(user.website)
  const phoneHref = user.phone
    ? `tel:${String(user.phone).replace(/[^\d+]/g, '')}`
    : ''

  return (
    <div>
      <BackLink />

      <article className="mt-4 rounded-md border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-2xl font-semibold text-gray-900">{user.name}</h1>
        <p className="mt-1 text-sm text-gray-500">
          @{user.username}
          {company.name ? ` · ${company.name}` : ''}
        </p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <section aria-labelledby="contact-heading">
            <h2
              id="contact-heading"
              className="text-base font-semibold text-gray-900"
            >
              Contact
            </h2>

            <dl className="mt-3 space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-0.5 text-sm">
                  <a
                    href={`mailto:${user.email}`}
                    className="break-all rounded-sm text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    {user.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                <dd className="mt-0.5 text-sm">
                  {phoneHref ? (
                    <a
                      href={phoneHref}
                      className="rounded-sm text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      {user.phone}
                    </a>
                  ) : (
                    <span className="text-gray-500">Not provided</span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Website</dt>
                <dd className="mt-0.5 text-sm">
                  {websiteUrl ? (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-sm text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      {user.website}
                    </a>
                  ) : (
                    <span className="text-gray-500">Not provided</span>
                  )}
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="address-heading">
            <h2
              id="address-heading"
              className="text-base font-semibold text-gray-900"
            >
              Address
            </h2>
            <address className="mt-3 text-sm not-italic leading-6 text-gray-700">
              {address.street}
              <br />
              {address.suite && (
                <>
                  {address.suite}
                  <br />
                </>
              )}
              {address.city}
              {address.zipcode ? ` ${address.zipcode}` : ''}
            </address>
            {address.geo && (
              <p className="mt-3 text-xs text-gray-500">
                Coordinates: {address.geo.lat}, {address.geo.lng}
              </p>
            )}
          </section>

          {company.name && (
            <section aria-labelledby="company-heading" className="sm:col-span-2">
              <h2
                id="company-heading"
                className="text-base font-semibold text-gray-900"
              >
                Company
              </h2>
              <p className="mt-3 text-sm font-medium text-gray-900">
                {company.name}
              </p>
              {company.catchPhrase && (
                <p className="mt-1 text-sm text-gray-600">
                  {company.catchPhrase}
                </p>
              )}
              {company.bs && (
                <p className="mt-2 text-xs text-gray-500">{company.bs}</p>
              )}
            </section>
          )}
        </div>
      </article>
    </div>
  )
}
