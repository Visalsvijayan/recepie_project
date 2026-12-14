# Recipe Explorer — React + TypeScript (TSX)

A teaching-ready four-page application built with React, Vite, Tailwind CSS, React Router DOM, Context API and the DummyJSON Recipes API.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in VS Code.
3. In the terminal run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

Production check:

```bash
npm run build
```

## Demo login

- Username: `emilys`
- Password: `emilyspass`

Authentication uses DummyJSON's demo endpoint. It is for learning only, not production security. The app stores the returned demo user in localStorage so refreshes keep the session.

## Pages and implementation map

| Requirement | File | What to explain |
|---|---|---|
| Login UI + API login | `src/pages/Login.tsx` | Controlled inputs, form submit, loading/error states |
| Context API | `src/context/AuthContext.tsx` | `createContext`, Provider, `useContext`, shared user state |
| Persist demo session | `AuthContext.tsx` | `useEffect`, `localStorage`, restoring user on refresh |
| Login/logout navigation | `Login.tsx`, `Navbar.tsx` | `useNavigate`, redirect after login/logout |
| Protected routes | `src/components/ProtectedRoute.tsx` | `Outlet`, `Navigate`, block guests |
| Dashboard recipes | `src/pages/Dashboard.tsx` | `useEffect`, fetch, `useState`, loading UI |
| Recipe listing + search | `src/pages/Recipes.tsx` | API search, `useSearchParams`, URL query string |
| Recipe details | `src/pages/RecipeDetails.tsx` | `useParams`, fetch one recipe by id |
| Reusable cards/navbar | `src/components/` | Props, TypeScript interfaces, component reuse |
| API response types | `src/types.ts` | TypeScript interfaces for API and app data |

## API endpoints used

- Login: `POST https://dummyjson.com/auth/login`
- Featured recipes: `GET https://dummyjson.com/recipes?limit=4`
- All/list recipes: `GET https://dummyjson.com/recipes?limit=30`
- Search: `GET https://dummyjson.com/recipes/search?q=pasta`
- One recipe: `GET https://dummyjson.com/recipes/1`

## Suggested classroom sequence

1. Start with the UI pages and explain the shared `Recipe` and `User` TypeScript types.
2. Explain `AuthProvider` and wrap the app with it in `main.tsx`.
3. Implement login, store the authenticated user in Context, and show errors.
4. Explain `useNavigate` and protected routing.
5. Fetch featured recipes in the Dashboard using `useEffect` + `useState`.
6. Add search with `useSearchParams`; demonstrate that the search term appears in the URL.
7. Open a recipe and explain the dynamic `:id` route with `useParams`.
8. Log out and demonstrate that protected pages redirect to Login.

## Notes

- The UI is built with Tailwind CSS; no component library or icon package is required.
- Food photography is loaded from Unsplash image URLs; an internet connection is needed for remote images and API data.
- DummyJSON is a mock API. Do not use this login approach as real-world production authentication.
- The login screen includes the public DummyJSON demo credentials to make classroom testing easier.
