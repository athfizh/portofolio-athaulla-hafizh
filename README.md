# Athaulla Hafizh — Portfolio

Personal site for project coordination work: case studies, delivery roles, and the technical background behind them.

Built with **Vite**, **Tailwind CSS v3**, and **Vanilla JavaScript**. Deployed to **GitHub Pages** as a static site. Bilingual: English by default, Bahasa Indonesia via the toggle.

Live: https://athfizh.github.io/portofolio-athaulla-hafizh/

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build to dist/
npm run preview  # preview the build
```

## Structure

```
portofolio-athaulla-hafizh/
├── index.html                 # Section shells, meta, JSON-LD
├── vite.config.js             # GitHub Pages base path
├── tailwind.config.js
├── public/
│   ├── favicon.svg
│   └── og-image.jpg           # 1200x630 social card
└── src/
    ├── style.css              # Tokens, layout, components, print, reduced motion
    ├── main.js                # Orchestrator: render + init controllers
    ├── assets/                # Profile photo, experience and award images
    ├── data/
    │   └── portfolioData.js   # All content, both languages
    ├── components/
    │   ├── about.js           # Hero: name, role, tagline, bio, education, languages
    │   ├── impact.js          # Metric band
    │   ├── experience.js      # Roles with highlights and galleries
    │   ├── caseStudies.js     # Context, scope, approach, risks, results, reflection
    │   ├── awards.js
    │   ├── projects.js        # Technical delivery evidence
    │   ├── skills.js          # PM competencies, tools, technical literacy, certifications
    │   ├── contact.js
    │   ├── navbar.js
    │   ├── footer.js
    │   ├── lightbox.js
    │   ├── commandPalette.js
    │   └── preloader.js       # Counter bound to real load milestones
    └── utils/
        ├── assets.js          # Deterministic asset map
        ├── clipboard.js
        ├── cursor.js
        ├── dom.js
        ├── i18n.js
        ├── scroll.js
        └── theme.js
```

## Editing content

Everything lives in `src/data/portfolioData.js`. No HTML changes needed for copy edits.

Sections: `profile`, `ui`, `about`, `impact`, `experiences`, `caseStudies`, `projects`, `capabilities`, `certifications`, `awards`, `languages`, `footer`.

Each text field carries `en` and `id`. Keep both in sync when editing.

## Deploy

```bash
npm run deploy   # builds and pushes dist/ to gh-pages
```

The GitHub Actions workflow at `.github/workflows/deploy.yml` also deploys on push to `main`. Ensure `base` in `vite.config.js` matches the repository name.

## Notes

- The preloader percentage tracks settled load milestones (hero image, window load) and releases at 1.8s regardless, so a slow asset cannot trap the page.
- A Content-Security-Policy meta tag is injected at build time (hash for the inline JSON-LD, no unsafe-inline for scripts).
- Reveal animations are progressive enhancement: content is visible without JS and under prefers-reduced-motion.
- Motion and the custom cursor are disabled under `prefers-reduced-motion`.
- `CV/` and `CAREER/` are gitignored: local working documents, not published content.
