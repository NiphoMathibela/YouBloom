import { Link } from 'react-router-dom'

export default function UserCard({ user }) {
  const companyName = user.company?.name
  const city = user.address?.city
  const meta = [companyName, city].filter(Boolean).join(' · ')

  return (
    <Link
      to={`/users/${user.id}`}
      className="block h-full rounded-md border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <h2 className="text-base font-semibold text-gray-900">{user.name}</h2>
      <p className="mt-0.5 text-sm text-gray-500">@{user.username}</p>
      <p className="mt-3 break-all text-sm text-gray-700">{user.email}</p>
      {meta && <p className="mt-2 text-xs text-gray-500">{meta}</p>}
    </Link>
  )
}
