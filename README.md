# Smit Rathod — Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit the content

Everything on the page (profile, links, experience, education, projects, skills) is in
**`src/lib/data.ts`**. Change the text there and the whole site updates.

- Résumé download: replace `public/smit-rathod-resume.pdf`.
- Turn the "Open to new opportunities" badge off: set `available: false` in `profile`.
- Add a project: add an object to `projects`. `featured: true` shows it as a large card;
  `visual` picks the mock-up style (`dashboard`, `shop`, `paper` or `site`).

## Deploy

Push to GitHub and import the repository in [Vercel](https://vercel.com/new) with the default
settings. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://smitrathod.dev`)
so social share images use the right URL.

## Checks

```bash
npm run lint     # Biome
npx tsc --noEmit # types
npx knip         # unused files/exports
npm run build
```
