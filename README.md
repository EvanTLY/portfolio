# Portfolio

A responsive personal portfolio website built with **React** and **Vite**.

## Features

- Responsive single-page layout
- Sticky navigation with mobile menu
- Hero, About, Projects, Skills, and Contact sections
- Project cards with expandable tech stacks
- Tabbed skills by category
- Centered footer with quick links and contact

## Tech Stack

- React 19
- Vite 8
- Plain CSS (design tokens)
- Inline SVG icons

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure

```
src/
├── components/   # Header, Hero, About, Projects, Skills, Contact, Footer
├── data/         # personal.js, projects.js, skills.js
├── styles/       # main.css (design tokens)
├── App.jsx
└── main.jsx
```

Customize content in `src/data/` (personal info, projects, skills). Place your resume PDF at `public/resume.pdf` for the download buttons.

## Deployment

Build produces a static `dist/` folder. Deploy to Vercel, Netlify, GitHub Pages, or any static host. For GitHub Pages, set the `base` path in `vite.config.js`.
