# Autoškola Falář – web

Web autoškoly Stanislava Faláře ve Vimperku: https://www.autoskola-falar.cz

Next.js (App Router) + Tailwind CSS 4, hosting Vercel (deploy z `main`), doména u WEDOS.

## Vývoj

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Struktura

- `src/app/page.tsx` – úvodní stránka složená ze sekcí v `src/components/`
- `src/app/gdpr`, `src/app/obchodni-podminky` – právní stránky
- `src/app/layout.tsx` – metadata, Open Graph, strukturovaná data (JSON-LD)
- `public/documents/` – přihláška a lékařský posudek ke stažení (přihláška je vyplnitelný PDF formulář – při kompresi nezničit pole)
- Sekce `News` a `Gallery` jsou připravené, ale v `page.tsx` skryté

## Bezpečnostní hlavičky

Nastavené v `next.config.ts` (`headers()`).
