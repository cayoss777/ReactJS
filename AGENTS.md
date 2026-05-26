# frontReactVite

React 19 + Vite 8 SPA (JS, not TS).

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (HMR) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint (flat config, `eslint.config.js`) |

No tests, no typecheck, no codegen.

## Architecture

- **Entry**: `src/main.jsx` → `src/App.jsx`
- **Components**: `src/components/` (Navbar, Hero, About, Projects, Contact, Footer, MiBoton, SocialIcons)
- **Styling**: Plain CSS files per component + `src/index.css` for global theme (CSS custom properties)
- **Icons**: Font Awesome via CDN in `index.html`
- **No router, no state management library, no CSS framework**

## Theme

- Light/dark via CSS custom properties in `src/index.css`
- System preference respected by default (`prefers-color-scheme`)
- Manual override: toggle button in Navbar sets `html.light` / `html.dark` class (persisted to localStorage key `theme`)

## Sections

- `#hero` – presentation with avatar and CV download CTA
- `#about` – skill cards (Web, UI/UX, Cloud)
- `#projects` – project cards with description and tech tags
- `#contact` – email link and social icons
