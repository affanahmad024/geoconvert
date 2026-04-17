# Architecture

This section explains the frontend structure at a high level.

## Core stack

- React with TypeScript
- Vite for development and build
- React Router for page navigation
- Tailwind CSS for styling
- React Hot Toast for user messages

## Main directories

- `src/` — application source code
- `src/pages/` — page-level screens like `Landing`, `Convert`, `Dashboard`, and `Docs`
- `src/components/` — reusable UI pieces such as `Navbar` and `Footer`
- `src/lib/` — shared helpers and auth state management
- `src/assets/` — static images or design files

## App flow

- `src/App.tsx` sets up routing and global layout.
- `AuthProvider` manages user authentication state.
- Pages are rendered inside `Routes` and protected by login state where needed.
- The site supports both public pages and authenticated app routes.

## Conversion flow

- File upload and conversion selection happen in the `Convert` page.
- The frontend sends requests to the backend API and displays success or error messages.
- Download links are provided after successful conversion.

## Notes for contributors

- Keep UI concerns inside `components/`.
- Page logic belongs in `src/pages/`.
- Shared utilities belong in `src/lib/`.
- Styling is handled by Tailwind classes.
