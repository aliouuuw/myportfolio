# aliouwade.com

My portfolio, in English and French. One page lists my work, each project as one link to the live product. A second view has my background, a career graph drawn as a git history, and a contact form.

Live: https://aliouwade.com

## Stack

- Astro 5, static pages plus one server route (`src/pages/api/contact.ts`, Resend)
- MDX content with Zod schemas (`content/work/`)
- Hand-tuned CSS, system fonts, light vanilla JS
- Vercel

## Run it locally

```bash
bun install
bun run dev
```

`bun run build` runs `astro check` and the production build.

## Where things are

- `src/components/home/Home.astro`: the home page
- `src/data/projects.ts`: current projects at the top of the Work list
- `content/work/<slug>/{en,fr}.mdx`: older project write-ups
- `AGENTS.md`: conventions for coding agents in this repo
