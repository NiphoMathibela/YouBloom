export default function Loader({ label = 'Loading...' }) {
  return (
    <div
      role="status"
      className="rounded-md border border-gray-200 bg-white p-6 text-center text-sm text-gray-600"
    >
      {label}
    </div>
  )
}
