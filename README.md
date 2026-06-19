# Vaccine Design Agent — VAXPIPE Dashboard

A prototype web dashboard for CEPI's VAXPIPE vaccine design pipeline. The app walks researchers through a multi-step workflow: submitting a FASTA sequence, selecting a structure prediction engine (e.g. AlphaFold), running the VAXPIPE pipeline, and reviewing results — all in a single-page React interface.

!!Please be aware that ALL data is mockup data and just serves for visualization!!

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for results visualisation

## Prerequisites

- **Node.js** ≥ 18 ([download](https://nodejs.org/))
- **npm** ≥ 9 (bundled with Node.js)

Verify your versions:

```bash
node -v
npm -v
```

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd vaxpipe_dash

# 2. Install dependencies
npm install
```

## Running locally

```bash
npm run dev
```

Vite starts a development server with hot-module replacement. Open the URL printed in your terminal (typically `http://localhost:5173`).

## Other commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build optimised production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the source |

## Project structure

```
vaxpipe_dash/
├── public/              # Static assets (PDB file, icons)
├── src/
│   ├── components/      # One component per pipeline phase
│   │   ├── LandingPage.jsx       # Phase 1 — FASTA input
│   │   ├── EngineSelection.jsx   # Phase 2 — engine choice
│   │   ├── StructureLoading.jsx  # Phase 3 — structure prediction
│   │   ├── VaxpipeSetup.jsx      # Phase 4 — pipeline configuration
│   │   ├── VaxpipeRunning.jsx    # Phase 5 — pipeline execution
│   │   ├── ResultsDashboard.jsx  # Phase 6 — results & charts
│   │   └── PDBViewer.jsx         # 3D structure viewer component
│   ├── App.jsx          # Root component, phase routing
│   └── main.jsx         # React entry point
├── index.html
├── vite.config.js
└── package.json
```

## Notes

- This is an internal prototype (`v0.0.1`). No backend is connected; pipeline steps are simulated in the frontend.
- The `dist/` folder contains a pre-built snapshot and can be served statically if needed.
