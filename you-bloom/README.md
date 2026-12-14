# YouBloom

A small people directory built with React and Vite. Sign in with a demo phone number, browse a list of people, search the list, and open a profile for contact and company details.

## Demo login

Use **`+254712345678`**. The number is also shown on the sign-in page with a "Use this number" button.

Authentication is mocked for this front-end build. Only that number signs in, and any other correctly formatted number returns "Invalid credentials". A successful sign-in is saved in `localStorage` under `youbloom.phone`, so refreshing the page keeps you signed in.

## Tech stack

- React 19 and Vite 8 (JavaScript)
- React Router 6
- Tailwind CSS 4
- Vitest 5 and React Testing Library
- Plain `fetch` wrapped in a small API service
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for the user data

## Running locally

You need Node.js 22.12 or newer and npm. The app calls JSONPlaceholder, so it also needs an internet connection.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm test          # run the Vitest suite once
npm run test:watch
npm run lint
npm run build
npm run preview
```

The tests cover phone validation, the login form, protected routing, the directory search and retry states, the profile page's success, empty, 404 and error states, and the not-found route.

## Folder structure

```text
src/
|-- __tests__/
|   |-- App.test.jsx
|   |-- DetailPage.test.jsx
|   |-- LoginPage.test.jsx
|   |-- MainPage.test.jsx
|   |-- ProtectedRoute.test.jsx
|   `-- validators.test.js
|-- components/
|   |-- ErrorMessage.jsx
|   |-- Loader.jsx
|   |-- Navbar.jsx
|   |-- ProtectedRoute.jsx
|   |-- SearchBar.jsx
|   `-- UserCard.jsx
|-- context/
|   `-- AuthContext.jsx
|-- pages/
|   |-- DetailPage.jsx
|   |-- LoginPage.jsx
|   |-- MainPage.jsx
|   `-- NotFoundPage.jsx
|-- services/
|   `-- api.js
|-- test/
|   `-- setup.js
|-- utils/
|   `-- validators.js
|-- App.jsx
|-- index.css
`-- main.jsx
```

## Routes

| Route | Access | Page |
| --- | --- | --- |
| `/login` | Public; signed-in users are redirected to `/` | Sign in |
| `/` | Protected | Directory |
| `/users/:id` | Protected | Profile |
| `*` | Public | Not found |

## Notes and assumptions

- This is a front-end demo, so authentication is mocked. The stored phone number is only a UI session flag; there is no token, password or server-side check.
- The demo number is the only accepted login. The phone validator still checks the format in full: a `+254` prefix followed by nine digits.
- User data comes from JSONPlaceholder, which returns ten users and needs no API key. Each fetch shows a loading message, and a failed fetch shows the error with a Retry button.
- Search runs on the client over the ten users, matching name, username and email without regard to case. Server-side search and pagination would make more sense with a larger data set.
- Profiles do not use photos because the API has no image field.
- A missing profile can come back as a 404 or an empty object. Both are treated as "User not found", so a bad URL does not crash the page.
- `/users/:id` displays the full address and company fields from JSONPlaceholder, including the suite, postcode, coordinates, catchphrase and business line.
- Routing uses the browser history API, so a static host needs a fallback to `index.html` for direct visits to `/users/:id` to work.
