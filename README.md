# Omkar Londhe — Portfolio

Personal developer portfolio showcasing projects, skills, education, experience, and certifications.

## Tech Stack

- **UI & Build:** React 19, Vite 8
- **Animation & Scroll:** Framer Motion 12, Lenis
- **Background:** Lightweight custom Canvas 2D perspective wireframe (zero WebGL overhead, pauses when idle/hidden, respects `prefers-reduced-motion`)
- **Styling:** Responsive CSS with WCAG AA contrast tokens and keyboard-accessible navigation

## Features

- Interactive project category filters (`All`, `Full-Stack`, `Cloud/DevOps`, `AI/ML`, `Game Dev`)
- Accessible project detail modal (`Escape` close, focus trap, preview screenshots)
- One-click copy buttons for email & phone with live toast confirmation
- Mobile-friendly hamburger navigation with `Escape` / outside-click dismissal & scrollable landscape menu
- Print stylesheet, reduced-motion support, and clean SEO/Open Graph metadata

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint checks

## Customization

- Update personal info, projects, skills, experience, and links in `src/data/portfolio.js`.
- To enable the **Resume** download button, place your PDF in `public/` and set `profile.resumeUrl` in `src/data/portfolio.js`.
- To display certificate verification links, replace `link: null` with your credential URL in `certifications`.
