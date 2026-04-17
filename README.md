# GeoConvert Frontend

This repository contains the GeoConvert frontend application, a React + TypeScript + Vite project for uploading coordinate files, selecting coordinate systems, and managing user accounts.

## Documentation

The frontend now includes a dedicated docs section. Start here:

- `docs/README.md`

The docs explain how to run the app, use the main screens, and understand the architecture without reading every source file.

## What this app includes

- Public pages for landing, pricing, and built-in product docs
- User authentication with login, registration, password reset, and email verification
- A conversion page for CSV and Excel coordinate uploads
- A dashboard page for history and usage tracking
- Settings for profile updates and account management

## Run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- This frontend is designed to work with the GeoConvert backend API.
- The app includes an in-app docs page at `/docs`.
- Update navigation in `src/components/Navbar.tsx` and page routes in `src/App.tsx`.

## Proof of update

- Created `GeoConvert/docs/` with frontend docs.
- Updated this README to point to the new docs.
- Verified the frontend routes and app structure while writing the docs.
