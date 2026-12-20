# Heng Nguonhour’s developer portfolio

A single-page Vue 3 and TypeScript portfolio with self-hosted fonts, original felt workspace and project artwork, a photo extracted from the supplied CV, and local PDF viewing and download.

## Development

Use Node 24 and npm. Run `npm ci` followed by `npm run dev`. Vite prints the local URL. Run `npm run format` to apply Prettier.

## Content and structure

- `src/data/portfolio.ts` contains the public profile, project details, skills and education.
- `src/sections` and `src/components` contain page sections, navigation, CV links and project dialogs.
- `src/composables/motion.ts` controls reduced-motion-aware section entrances. Design tokens and responsive layouts live in `src/styles/main.css`.
- `public/art` holds optimized WebP illustrations and the authorized portrait. Project images illustrate concepts.
- The public CV is a separate PDF composed from the public profile. After content changes, install Chromium with `npx playwright install chromium` and run `node scripts/generate-cv.mjs` on Node 24. The original CV files stay outside the website.

## Verification

Run `npm run lint`, `npm test`, `npm run build`, `npx playwright install chromium`, then `npm run e2e`. The build includes type checking. Playwright serves the production build and checks navigation, keyboard dialogs, external link destinations, downloading, reduced motion, axe accessibility and horizontal overflow at 320, 768, 1024 and 1440 pixels. Set `CHROME_CHANNEL=chrome` to use an installed Chrome. GitHub Actions runs the checks on pushes and pull requests.

## Deployment

Import the repository into Vercel, select Vite, use Node 24, set the build command to `npm run build` and output directory to `dist`. Set `SITE_URL` to the final HTTPS origin. The build generates an absolute sitemap, canonical link and social image URL when an origin is supplied. Vercel's production host and Cloudflare Pages' build URL are supported fallbacks. Use `npm run preview` to inspect the built site locally.

## Information awaiting confirmation

Public project repositories, live demos, implementation screenshots, individual ClassroomCast feature completion, public email and final deployment domain were not supplied. ClassroomCast responsibilities are presented as ongoing work. LinkedIn is the contact channel. Production deployment is pending.

## Local verification results

Type checking, ESLint, the production build, two Vitest tests and five Playwright tests passed. A mobile Lighthouse run against the local production preview scored 88 for performance and 100 each for accessibility, best practices and SEO. Hosting and network conditions can change these scores.
