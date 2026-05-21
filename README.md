# BioLink Genomics

A Vite + React + TypeScript prototype for the BioLink Genomics website and client portal. The app uses client-side routing with React Router and preserves the local AI Studio/Vite project structure while replacing the mismatched single-screen demo with routed BioLink pages.

## Install

This project uses Tailwind CSS v4 and Vite's Tailwind plugin. Those packages require Node 20 or newer.

```bash
nvm install
nvm use
node -v
npm -v
```

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

For WSL or access from your Windows browser, run:

```bash
npm run dev -- --host 0.0.0.0
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Main Routes

- `/`
- `/services`
- `/services/single-cell`
- `/services/multi-omics`
- `/services/machine-learning-biomarkers`
- `/case-studies`
- `/about`
- `/contact`
- `/contact/success`
- `/login`
- `/dashboard`
- `/dashboard/projects`
- `/dashboard/reports`
- `/dashboard/settings`
- `*`

## Prototype Notes

- Contact form submission redirects to `/contact/success` only. See the `BACKEND TODO` comment in `src/pages/ContactPage.tsx`.
- Login redirects to `/dashboard` only. See the `AUTH TODO` comment in `src/pages/LoginPage.tsx`.
- A route-level `ROUTING QUESTION` comment remains in `src/App.tsx` because the available export did not include separate legacy page files beyond the old AI Studio app.
