# Portfolio — Athaulla Hafizh

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

**Personal site for project coordination and technical delivery work.** Berisi studi kasus, peran delivery, dan latar teknis di belakangnya. Bilingual: Inggris sebagai default, Bahasa Indonesia lewat toggle.

🔗 **Live:** [athfizh.github.io/portofolio-athaulla-hafizh](https://athfizh.github.io/portofolio-athaulla-hafizh/)

[![GitHub last commit](https://img.shields.io/github/last-commit/athfizh/portofolio-athaulla-hafizh?style=flat-square&color=f472b6)](https://github.com/athfizh/portofolio-athaulla-hafizh)
[![Repo size](https://img.shields.io/github/repo-size/athfizh/portofolio-athaulla-hafizh?style=flat-square&color=60a5fa)](https://github.com/athfizh/portofolio-athaulla-hafizh)

---

## 🚀 Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build to dist/
npm run preview  # preview the build
```

---

## 📂 Structure

```text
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

---

## ✏️ Editing content

Semua teks berada di `src/data/portfolioData.js`. Tidak perlu menyentuh HTML untuk mengubah isi.

Section: `profile`, `ui`, `about`, `impact`, `experiences`, `caseStudies`, `projects`, `capabilities`, `certifications`, `awards`, `languages`, `footer`.

Setiap field teks memiliki `en` dan `id`. Jaga keduanya tetap sinkron saat mengedit.

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|---|---|
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v3, custom CSS tokens |
| **Language** | Vanilla JavaScript (ES modules) |
| **Icons** | Inline SVG |
| **Fonts** | System font stack |
| **Deployment** | GitHub Pages via GitHub Actions |
| **Internationalization** | Custom `i18n.js` (EN/ID) |

---

## 🚀 Deploy

```bash
npm run deploy   # builds and pushes dist/ to gh-pages
```

Workflow GitHub Actions di `.github/workflows/deploy.yml` juga melakukan deploy otomatis pada setiap push ke `main`. Pastikan `base` di `vite.config.js` sesuai dengan nama repository.

---

## 📝 Catatan Implementasi

- Preloader mengikuti milestone pemuatan nyata (hero image, window load) dan tetap melepas di 1.8 detik, sehingga aset lambat tidak bisa mengunci halaman.
- Content-Security-Policy di-*inject* saat build: hash untuk JSON-LD inline, tanpa `unsafe-inline` untuk script.
- Animasi reveal bersifat *progressive enhancement*: konten tetap terlihat tanpa JavaScript dan saat `prefers-reduced-motion`.
- Motion dan custom cursor dinonaktifkan pada `prefers-reduced-motion`.
- Folder `CV/` dan `CAREER/` di-*gitignore*: dokumen kerja lokal, bukan konten publik.

---

## 📚 Referensi

| Referensi | Tautan |
|---|:---:|
| Vite Documentation | [Akses Docs](https://vitejs.dev/guide/) |
| Tailwind CSS v3 | [Akses Docs](https://v3.tailwindcss.com/docs) |
| GitHub Pages | [Akses Docs](https://docs.github.com/en/pages) |
| MDN — Content Security Policy | [Akses Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) |
| MDN — prefers-reduced-motion | [Akses Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) |
| Schema.org — Person | [Akses Docs](https://schema.org/Person) |

---

## 👨‍💻 Author

**Athaulla Hafizh** — D-IV Teknik Informatika, Politeknik Negeri Malang

[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:athaullahafizh@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/athaullahafizh/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/athfizh)

---

<div align="center">

<sub>🌐 Personal portfolio — project coordination and technical delivery</sub>

</div>
