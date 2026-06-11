# AI Smart City 2050

A production-ready 3D city builder built with React, Vite, React Three Fiber, Zustand, and Tailwind CSS.

## Features

- **Grid-based placement** — Snap buildings to a 48×48 tile map with collision detection
- **8 building types** — Residential, commercial, industrial, parks, roads, solar, water, and AI towers
- **Live city stats** — Budget, population, energy balance, and sustainability score
- **Tools** — Build, select, and demolish modes with undo/redo
- **Camera** — Orbit controls with overview, top-down, and street-level presets
- **Persistence** — Save and load your city to localStorage

## Tech Stack

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [Drei](https://github.com/pmndrs/drei)
- [Zustand](https://github.com/pmndrs/zustand) for state management
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Controls

| Key | Action |
|-----|--------|
| `1` / `2` / `3` | Build / Select / Demolish |
| `R` | Rotate building |
| `G` | Toggle grid |
| `Delete` | Remove selected building |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |
| Mouse drag | Orbit camera |
| Scroll | Zoom |

## Project Structure

```
src/
├── components/
│   ├── buildings/     # 3D building meshes and placement logic
│   ├── canvas/        # R3F scene, lighting, camera, grid
│   └── ui/            # HUD panels and toolbar
├── constants/         # Grid config and building definitions
├── hooks/             # Keyboard shortcuts
├── store/             # Zustand stores (city + UI)
└── utils/             # LocalStorage helpers
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run preview` — Preview production build
