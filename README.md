# Payal Pal — Portfolio

Personal portfolio built with Next.js (App Router) and TypeScript. No UI libraries: plain CSS in `app/globals.css`.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Editing content

All text lives in [`lib/content.ts`](lib/content.ts): profile, projects, expertise, process, experience, education.
The downloadable CV is `public/Payal_Pal_CV.pdf`; replace that file to update it.

## Structure

```
app/          layout, page, global styles, favicon
components/   Nav, Reveal (scroll animation), WorkArt (project illustrations)
lib/          site content
public/       CV PDF
```

## Deploy

Push to GitHub, then import the repo at vercel.com/new. Vercel detects Next.js automatically: no settings needed.
