# Sekolah Alam Indonesia

The website is built with TanStack Start, TanStack Router, React, and Tailwind CSS. Sanity provides editorial content.

## Development

Use pnpm to install dependencies and run the app:

```sh
pnpm install
pnpm dev
```

Useful commands:

```sh
pnpm generate-routes
pnpm check
pnpm build
pnpm preview
```

## Sanity configuration

Set these variables in `.env.local`:

```dotenv
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
```

Sanity queries are called through TanStack Start server functions so the browser does not need direct Sanity CORS access.

## Routes and structure

- `src/routes/_sai/` contains the website pages and their TanStack Router loaders.
- `src/routes/_sai.tsx` provides the SAI layout, footer, and WhatsApp button.
- `src/components/sai/` contains shared site components.
- `src/lib/sanity/client.ts` configures the Sanity client and image URL builder.
- `src/styles.css` defines Tailwind, site colors, and local fonts.

TanStack Router generates `src/routeTree.gen.ts` from the file-based routes. Do not edit that generated file by hand; run `pnpm generate-routes` after changing route files.

## Deployment

The project uses the Cloudflare Vite plugin and `wrangler.jsonc`. Configure production environment variables in Cloudflare, then deploy with:

```sh
pnpm deploy
```
