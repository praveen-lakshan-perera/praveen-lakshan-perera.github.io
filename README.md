# Praveen Lakshan — Portfolio (v2 React Upgrade)

A modern, luxury-tech portfolio built with **React, TypeScript, Vite, Tailwind CSS, and Framer Motion**, representing my profile as a Software Engineer, Product Builder, Co-Founder of LexoraTech, and AI-focused developer.

## Highlights

- **Royal Blue & Gold Luxury-Tech Design System** with a smooth **Light / Dark theme toggle** (persisted with system preference detection and zero-flash startup).
- **Interactive Hero Console** featuring live Sri Lanka local time (`IST`), availability indicator, and switchable views (**Overview**, **Core Stack**, **Live Focus**).
- **3D Tilt & Cursor Spotlight Bento Cards** built with spring physics (`framer-motion`) across Hero metrics, About, Core Positioning, Featured Projects, AI Engineering, Tech Stack, and Journey.
- **Accessible Interactive Contact Experience** with one-click email copy (`praveenlakshan05@gmail.com`), keyboard-navigable custom dropdown, and `mailto:` email preparation.
- **GitHub Pages Ready** with an automated workflow in `.github/workflows/deploy.yml`.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom Glassmorphism & Architectural Grid System
- **Animation**: Framer Motion
- **Icons**: Lucide React + Devicon

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. Push changes to `main` (or merge `dev` into `main`).
2. In your GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) will automatically build and publish `dist/`.
