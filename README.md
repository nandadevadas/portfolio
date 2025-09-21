# Nanda Teacher Portfolio

A clean, minimal, and professional portfolio website for a secondary science teacher. Built with Astro + Tailwind CSS, featuring a modern design system with accessible layout and deployment-ready workflows.

## Design Philosophy

This portfolio features a clean, minimal design with:
- **Professional color palette**: Clean grays with blue accents
- **Consistent typography**: Inter font family for readability
- **Minimal visual noise**: Removed complex gradients and blur effects
- **Structured layout**: Clear information hierarchy and spacing
- **Responsive design**: Works seamlessly across all devices

## Prerequisites
- Node.js LTS (tested with v22.19.0)
- npm 10+

## Project Setup
```bash
npm create astro@latest my-portfolio -- --template basics --typescript --yes
cd my-portfolio
npm run astro add tailwind -- --yes
npm install
```

## Local Development
```bash
npm run dev
```
Visit http://localhost:4321/ and use `Ctrl+C` to stop. Run `npm run build && npm run preview` for a production preview.

## Scripts & Checks
- `npm run lint` – ESLint with Astro, TypeScript, and a11y rules
- `npm run format` – Prettier with the Astro plugin
- `npm run check` – `astro check` for type and build safety
- `npm run build` – Production build to `dist/`

CI (`.github/workflows/ci.yml`) runs install, lint, check, and build on pushes and pull requests.

## Content & Assets
- Artifacts live in `src/content/artifacts/` and follow the schema in `src/content/config.ts`.
- Images reside in `public/images/` with matching `.webp` and `.jpg` copies; OG defaults are under `public/images/og-default.jpg`.
- Use the template at `docs/artifact-template.md` when drafting new artifacts.

## Quality & Testing
- Manual QA steps are documented in `TESTING.md`.
- For Lighthouse targets (≥90 Performance, ≥95 Accessibility), optimize image sizes, lazy-load below-the-fold imagery, and avoid blocking scripts.
- Contact form uses Formspree test endpoint (`https://formspree.io/f/mayvlqnd`). Update before production.

## Deployment
### Cloudflare Pages
1. Push this repo to GitHub.
2. In Cloudflare Pages, create a project from the repo.
3. Build command: `npm run build`; Output directory: `dist`.
4. Set Node version to 22 (or latest LTS) in build settings.
5. Add a custom domain under **Custom Domains**, then enable automatic redirects so `www` resolves to the apex domain.
6. No custom `_headers` or `_redirects` files are required for the Astro defaults.

### Vercel
1. Import the GitHub repo into Vercel (framework auto-detects Astro).
2. No environment variables required.
3. After the initial deploy, attach a custom domain and activate HTTPS.
4. Vercel generates preview deployments for every pull request by default.

## Troubleshooting FAQ
- **Content collection schema mismatch:** Run `npm run check` to surface the exact field mismatch; ensure new markdown frontmatter matches `src/content/config.ts`.
- **Missing asset paths:** Confirm images exist in `public/images/` (both `.webp` and `.jpg`) and that frontmatter paths start with `/images/`.
- **Tailwind classes not applying:** Verify `src/styles/tailwind.css` is imported by `BaseLayout.astro` and restart `npm run dev` to clear Vite cache.
- **Cloudflare build failing:** Ensure the project uses Node 22+, install with `npm ci`, and disable `--frozen-lockfile` if dependencies were updated locally.
- **Form submissions rejected:** Check the Formspree endpoint ID, or fall back to direct email while the endpoint is verified.

## Performance Tips
- Use `<picture>` with WebP sources (see `ArtifactCard.astro`) and keep explicit `width`/`height` attributes.
- Limit hero copy fonts to the system stack to avoid extra requests.
- Audit bundle size with `npm run build -- --verbose` if Lighthouse dips below targets.

## Next Steps
- Review `docs/artifact-template.md` for creating new artifacts.
- Replace `public/nanda-resume.pdf` with an updated resume export when available.
- Update `astro.config.mjs` `site` value when the production URL is finalized.

