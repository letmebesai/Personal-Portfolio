# Sai Srinivas Chintapenta

[Live portfolio](https://letmebesai.github.io/Personal-Portfolio/)

Next.js App Router exports static HTML using strict TypeScript and Tailwind. Server pages share app/data.ts. Interactive components in components/client.tsx handle the theme, navigation, GitHub public statistics, email drafts and project filters. The shadcn-style button uses Radix Slot and CVA. No database or secrets are required.

## Development

Use Node 24 and npm ci. Set local values from .env.example in .env.local and run npm run dev. For production checks run npm run lint, npm run typecheck, npm test, then npm run build. Format changes with npx prettier --write app components tests.

For browser tests build with NEXT_PUBLIC_BASE_PATH=/Personal-Portfolio and run npm run e2e with Chrome installed. In CI install Chromium with npx playwright install --with-deps chromium. The test server exposes only the local out directory on loopback.

## Content

Edit projects and skills in app/data.ts. Each project slug generates an indexed case study and sitemap entry. Update the timeline and publication in app/page.tsx. Notes are local trusted MDX in app/notes/page.mdx. Update public/resume.pdf separately when credentials change. Run node art.mjs to regenerate the background and portrait. Keep private documents outside public.

## Deployment

GitHub Actions validates pull requests and publishes out on main pushes. Keep Pages source set to GitHub Actions. The base path must match the repository name. GitHub Pages controls headers and HTTPS. Set NEXT_PUBLIC_SITE_URL to the canonical URL without trailing slash for other hosts.

For Vercel import this repository with Next.js defaults, leave NEXT_PUBLIC_BASE_PATH empty, set NEXT_PUBLIC_SITE_URL to the production origin and enable preview deployments for pull requests. Add a verified domain through Vercel Domains and follow its DNS instructions. Enable Web Analytics in Vercel and set NEXT_PUBLIC_ANALYTICS=1 only there. vercel.json sets security headers. The static export uses inline Next.js hydration scripts.

GitHub activity is cached locally for an hour and falls back to a profile link. The contact form hands off to the visitor's mail app. No form data is stored or transmitted by the site.
