# Baxterford IT – One‑pager (Next.js + Tailwind)

Klar att deploya på **Vercel**.

## Snabbstart lokalt
```bash
npm i
npm run dev
# öppna http://localhost:3000
```

## Deploy till Vercel (gratis)
1. Gå till https://vercel.com → New Project → Import (ladda upp denna mapp som ZIP eller via GitHub).
2. Klicka **Deploy** → du får en publik `.vercel.app`‑URL.
3. (Valfritt) Lägg till egen domän i Project → Settings → Domains.

## Struktur
- `app/page.jsx` – själva sidan
- `app/layout.jsx` – global layout
- `styles/globals.css` – Tailwind
- `components/ui/*` – små UI‑fallbacks (enkla ersättare för shadcn/ui)
- `public/logo.png` – logotyp (lägg din riktiga logga med exakt detta filnamn)

## Notering
Klassen använder Tailwind. Inga extra konfigurationer behövs på Vercel.
