export default function SearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-md">
      <label
        htmlFor="people-search"
        className="block text-sm font-medium text-gray-700"
      >
        Search people
      </label>
      <input
        id="people-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Name, username or email"
        autoComplete="off"
        spellCheck="false"
        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  )
}
