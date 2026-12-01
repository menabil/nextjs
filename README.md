# Next.js Frontend Starter

A reusable frontend starter built with Next.js 16 App Router, React 19, and Tailwind CSS 4. It includes a shared site layout, sample Home and About pages, reusable UI components, and basic SEO routes.

## Requirements

- Node.js 20.9 or later
- npm

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edit `src/app/page.js` to change the home page. The development server reloads changes automatically.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Check source files with ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

## Configure the site URL

Set `SITE_URL` to the canonical URL for the deployed site. This value is used by metadata, `robots.txt`, and `sitemap.xml`.

PowerShell:

```powershell
$env:SITE_URL = "https://your-domain.com"
npm run build
```

Bash:

```bash
SITE_URL=https://your-domain.com npm run build
```

If `SITE_URL` is not set, the project uses `http://localhost:3000` for local development. Set the variable in your hosting provider's environment settings for deployment.

## Project structure

```text
src/
  app/                  App Router pages and route-level UI
    about/page.js        About page (`/about`)
    error.jsx            Route error boundary
    loading.jsx          Loading UI
    not-found.jsx        404 UI
    layout.js            Root layout, fonts, and global metadata
    page.js              Home page (`/`)
    robots.js            robots.txt metadata route
    sitemap.js           Sitemap metadata route
    globals.css          Tailwind import and global styles
  components/
    common/              Shared Header and Footer
    home/                Home page sections
    ui/                  Reusable UI components
  constants/             Site-wide configuration
  lib/                   Shared helpers (including `cn`)
```

Static files such as images and fonts can go in `public/` and be referenced from the site root, for example `/images/logo.svg`. When using remote images with `next/image`, allow only the required hosts in `next.config.mjs`.

## Before using this starter

- Update the site name and description in `src/constants/site.js`.
- Set `SITE_URL` for your domain.
- Replace the sample page content and navigation with your project content.
- Add any remote image hosts you actually use to the Next.js image configuration.
- Update the sitemap routes when you add public pages.

## Stack

- [Next.js](https://nextjs.org/docs) App Router
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- ESLint with the Next.js Core Web Vitals configuration

