This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Best way to proceed with minimal prompts

- **Give me one “Build Spec”** (using the template below) plus your assets. I’ll implement everything in one batch: components, animations (ported from 21stdev), design polish, and real content.
- **Drop assets into** `portfolio/public/` and reference them by filename in the spec.
- **Point me to 21stdev** sources (repo/files/URLs) and which effects to port; I’ll adapt them cleanly.

### What I’ll set up (once you send the spec)
- A single content source: `src/content/site.ts` powering all pages/sections.
- Section components under `src/components/sections/` aligned to your spec.
- Animation utilities and wrappers under `src/components/animations/` + `src/lib/animations.ts` (Framer Motion or the exact 21stdev patterns).
- Updated `app/page.tsx` to render sections from config.
- Replace placeholders with your assets/content.

### One-time “Build Spec” (fill and paste back)

```ts
<code_block_to_apply_changes_from>
```

### What I need from you (single message)
1. Paste the filled spec above.
2. Add any missing images to `portfolio/public/` and reference the filenames in the spec.
3. Share the 21stdev links/paths and confirm license is okay to reuse.

### What happens next
- I’ll implement the scaffolding, port the 21stdev animations/components, wire up your content, and replace placeholders—aimed to be done in one set of edits.
- I’ll add any required deps (e.g., Framer Motion) and ensure reduced-motion support and good performance.

If you prefer starting small, send just the homepage section of the spec first (hero, companies/logos, work/projects), and I’ll scaffold it so you can preview quickly.
