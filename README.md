# Kichir Michir – Coming Soon

Responsive, colourful, child-friendly bilingual New Year 2027 launch page built with the Next.js App Router and plain CSS.

## Run locally

Install Node.js 20.9 or newer and npm. From this directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm run start
```

Deploy to a Next.js-compatible host. Set `NEXT_PUBLIC_SITE_URL` to the final site URL when deploying for production social-sharing previews.

## Customize

- `app/page.js`: English/Bengali text, social links, navigation.
- `app/globals.css`: immersive full-bleed storybook composition, typography, and responsive layout.
- `app/layout.js`: SEO metadata.
- `public/new-year.webp`: handcrafted storybook-inspired mascot scene (with a separate mobile crop in public/new-year-mobile.webp).
- `public/logo.webp`: original supplied Kichir Michir logo.
- `public/fonts/`: locally hosted font assets and licences.

All four supplied social links are included. No backend, newsletter collection, or external font request is required.

## Live fireworks
The decoration is a real-time Canvas 2D particle animation, not a pre-rendered GIF or video. Rockets, glowing sparks, fading trails and simulated drift/gravity are rendered at runtime. The header pause control pauses the canvas; reduced-motion settings automatically disable it, and animation stops when the tab is hidden. No audio, external scripts, or added packages are required. The mascot scene is a still illustration in a photographic style.
