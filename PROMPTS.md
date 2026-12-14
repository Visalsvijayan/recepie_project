# AI UI Generation Prompts — Recipe Explorer (React + TypeScript)

Paste one prompt at a time into your UI-generation tool. These prompts intentionally request **presentation only**. After generating each page, save it as a `.tsx` component and add the TypeScript types/props you need. Keep the functionality in the supplied project logic.

## Prompt 1 — Login page

Create a modern, responsive Login Page for a Recipe Explorer application using **React, TypeScript (TSX), and Tailwind CSS**.

Design requirements:
- Beautiful food-themed login screen with a two-column desktop layout.
- Left side: attractive food image with a short welcome message and Recipe Explorer branding.
- Right side: clean login form card with username and password fields and a Login button.
- Warm cream, orange and earthy colors; rounded corners, subtle shadows and modern typography.
- Fully responsive on mobile and desktop.

Important:
- Return complete React **TSX** code, not JSX.
- Use native HTML elements and Tailwind CSS only; no external UI libraries.
- Define any props and data types explicitly.
- Use controlled-looking inputs for the visual UI, but do not implement authentication, Context API, API calls or navigation.
- Keep the page component self-contained. Do not add `any` types.

## Prompt 2 — Dashboard page

Create a modern Recipe Explorer Dashboard using **React, TypeScript (TSX), and Tailwind CSS**.

Design requirements:
- Responsive navigation bar with Recipe Explorer logo, Dashboard and Recipes links, and Logout button.
- Welcome heading: "Welcome, Student!"
- Hero section introducing the recipe collection.
- Featured Recipes section with four attractive recipe cards. Each card has food image, recipe name, cuisine, rating and View Recipe button.
- Clean footer, warm colors, rounded cards, subtle shadows and responsive layout.

Important:
- Return complete React TSX code.
- Use static typed placeholder data for the initial UI.
- Use Tailwind CSS and native elements only; no external UI libraries.
- Do not implement Context API, authentication, API calls or routing.
- Do not use `any`. Leave event handling and navigation for manual implementation.

## Prompt 3 — Recipes listing page

Create a modern Recipe Listing Page for Recipe Explorer using **React, TypeScript (TSX), and Tailwind CSS**.

Design requirements:
- Responsive navbar and Recipe Explorer branding.
- Page heading: "Explore recipes".
- Search input with a search icon.
- Responsive grid of recipe cards.
- Each card contains recipe image, name, cuisine, difficulty, preparation time, rating, review count and View Details button.
- Include a clean loading placeholder design and an empty search result message.
- Rounded cards, subtle hover effects and responsive layout.

Important:
- Return complete React TSX code.
- Use a TypeScript interface for the sample recipe data and static sample data for the initial UI.
- Use Tailwind CSS and native elements only; no external UI libraries.
- Do not implement API fetching, search logic, `useSearchParams` or navigation.
- Do not use `any`. Leave functionality for manual implementation.

## Prompt 4 — Recipe details page

Create a modern Recipe Details Page for Recipe Explorer using **React, TypeScript (TSX), and Tailwind CSS**.

Design requirements:
- Responsive navbar and Back to Recipes button.
- Large food image, recipe name and cuisine.
- Rating and review count.
- Information cards for preparation time, cooking time, servings, difficulty and calories per serving.
- Ingredients section with a clean list.
- Cooking Instructions section with numbered steps.
- Attractive spacing, rounded corners, subtle shadows and responsive layouts.

Important:
- Return complete React TSX code.
- Use TypeScript interfaces for recipe and ingredient/instruction data.
- Use static sample data for the initial UI.
- Use Tailwind CSS and native elements only; no external UI libraries.
- Do not implement `useParams`, API calls or navigation.
- Do not use `any`. Leave functionality for manual implementation.

## How to combine generated UI with the working project

The supplied project already has the full working pages and logic. If you want students to generate the visual layer independently:
1. Generate each page with the matching prompt above.
2. Replace the JSX inside the corresponding page component while keeping its imports, state, handlers and API logic.
3. Preserve the typed `Recipe` model from `src/types.ts`.
4. Keep the shared `Navbar`, `RecipeCard`, `AuthContext` and `ProtectedRoute` logic, or adapt the generated markup to use those components.
5. Run `npm run build` to catch TypeScript errors.
