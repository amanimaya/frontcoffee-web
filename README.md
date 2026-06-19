# Brew & Bloom — Specialty Coffee Shop

A modern, premium coffee shop website built with React and React Router.

## Features

- **Home** — Hero, about us, and best sellers
- **Menu** — Category filtering with responsive card grid
- **Gallery** — Masonry-style photo gallery with hover effects
- **Contact** — Contact form with validation, map placeholder, and FAQ accordion

## Tech Stack

- React 18
- React Router DOM 6
- Vite
- CSS (custom properties, Grid, Flexbox)

## Getting Started

```bash
cd coffee-shop
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── app/              # Root app component
├── shared/
│   ├── components/   # Reusable UI components
│   ├── layouts/      # Page layouts
│   ├── styles/       # Global CSS
│   └── utils/        # Helpers and constants
├── features/         # Feature-based modules
│   ├── home/
│   ├── menu/
│   ├── gallery/
│   └── contact/
├── pages/            # Page compositions
└── routes/           # Route configuration
```

## Scripts

| Command         | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |
