# FAQ

## What is the GeoConvert frontend?

The GeoConvert frontend is the React application users interact with. It provides pages for signup, login, file conversion, dashboard reporting, and account settings.

## Where are the main screens?

- `Landing` — product introduction and navigation
- `Pricing` — subscription options
- `Login` / `Register` — user authentication
- `Convert` — upload files and run coordinate conversions
- `Dashboard` — history and usage tracking
- `Settings` — update profile and account details
- `Docs` — built-in product documentation

## How do I start the app?

Run:

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## What backend does this app need?

The frontend expects the GeoConvert backend API to handle authentication, conversion jobs, payments, and email actions.

## How do I add a new page?

1. Create a new component in `src/pages/`.
2. Add a route for it in `src/App.tsx`.
3. If it requires authentication, make sure the user is redirected or shown a login prompt.

## Where can I change the navigation?

Update `src/components/Navbar.tsx`.

## Why is this docs folder useful?

This `docs/` folder is the main reference for the frontend. It is intended to be a final stop for new developers and product reviewers who want to understand how the app is organized and used.
