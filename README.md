# PatriTunisie (IHM / UI-UX MVP)

Minimal web implementation for the “PatriTunisie” UI/UX project (interactive governorate selection → monuments list → monument details), aligned with the deliverables.

## Features

- Governorate-based exploration (route: `/g/:governorateId`)
- Monuments list filtered by governorate
- Monument detail page (route: `/m/:monumentId`)
- FR/EN language toggle stored in `localStorage`

## Tech

- Vite + React + TypeScript
- React Router
- Tailwind CSS

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Data

- Governorates: `src/data/governorates.ts`
- Monuments: `src/data/monuments.ts`

## Notes

- The home page uses an interactive SVG governorate map. If needed, you can still swap it for a different SVG map later.

## Credits

- Tunisia governorates SVG is based on Simplemaps: https://simplemaps.com/resources/svg-tn
- License: https://simplemaps.com/resources/svg-license
