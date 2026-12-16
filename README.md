# Athaulla Hafizh - Personal Portfolio

A minimalist, accessible portfolio built with **React 18**, **TypeScript**, **Vite**, and **Tailwind CSS v3**, tested with **Vitest & React Testing Library**, and deployed to **GitHub Pages**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server (http://localhost:3000)
npm run dev

# 3. Typecheck and run test suite
npm run typecheck
npm test

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

## Deploy to GitHub Pages

Pushes to `main` automatically run `npm run typecheck`, `npm test`, and `npm run build` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) before publishing `dist/` to GitHub Pages.

Manual deploy is also available via:

```bash
npm run deploy
```

> **Note:** Ensure `vite.config.ts` keeps `base: '/portofolio-athaulla-hafizh/'` matching the GitHub repository name.

## Project Structure

```text
portofolio-athaulla-hafizh/
├── index.html                    # HTML shell, SEO metadata, JSON-LD, Google Fonts
├── vite.config.ts                # Vite + React + Vitest + production CSP plugin
├── tsconfig.json                 # Strict TypeScript configuration
├── tailwind.config.js            # Tailwind theme & typography tokens
├── postcss.config.js             # PostCSS (Tailwind + Autoprefixer)
├── package.json
├── public/                       # Static assets (favicon, og-card, robots, sitemap)
└── src/
    ├── main.tsx                  # React 18 entry point
    ├── App.tsx                   # Top-level shell & section composition
    ├── style.css                 # Design tokens, layout rules, dark mode, print
    ├── types/portfolio.ts        # Strict TypeScript domain interfaces
    ├── data/portfolioData.ts     # Bilingual (EN/ID) portfolio store
    ├── context/AppContext.tsx    # Language, theme, modal, and toast state
    ├── hooks/                    # useScrollSpy, useScrollReveal
    ├── utils/                    # Asset resolver, clipboard helper
    ├── components/               # Modular React UI components
    └── __tests__/                # Vitest + React Testing Library test suite
```

## Tech Stack

| Layer | Tool |
| :--- | :--- |
| UI Framework | React 18 |
| Language | TypeScript (strict) |
| Bundler & Dev Server | Vite 5 |
| Styling | Tailwind CSS v3 + CSS Custom Properties |
| Testing | Vitest + React Testing Library + jsdom |
| CI/CD & Hosting | GitHub Actions + GitHub Pages |
