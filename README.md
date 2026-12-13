# Backend Software Engineer Portfolio

A lightweight, dark-themed single-page personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4** (`@tailwindcss/vite`), and **Lucide React**.

## Customizing Your Information

All personal details, social links, services, projects, technical skills and professional experience live in a single editable file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

Update the following fields in `portfolioData.profile`:
- `fullName` — Displayed in the hero heading, footer and page metadata (remember to also update `<title>` in [`index.html`](index.html)).
- `brandMark` — Your initials or brand wordmark in the navigation bar.
- `email`, `githubUrl`, `linkedinUrl`, `resumeUrl` — Add your actual links. Unconfigured fields do not render broken links.
- `projects` — Update project statuses, confirmed technology tags, or repository/live URLs when available.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
