# Getting Started

This guide explains how to run the GeoConvert frontend locally.

## Requirements

- Node.js 18+ installed
- npm or yarn package manager
- Access to the GeoConvert backend API

## Install dependencies

From the `GeoConvert` folder:

```bash
npm install
```

## Run the development app

```bash
npm run dev
```

Open the app in your browser at the URL shown by Vite, usually:

- `http://localhost:5173`

## Build for production

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Notes

- The frontend expects the backend API to be available and configured for authentication and conversions.
- If you see CORS or network errors, confirm the backend origin is included in the frontend and backend settings.
- No additional setup is needed for the UI beyond installing dependencies and running the app.
