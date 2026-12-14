# FABXT

Manufacturing operations and quality management for a fictional Italian precision engineering business. The included records are synthetic. All changes are stored in this browser's `localStorage`; there is no backend, authentication, sensor connection, or multi-user synchronization.

## Run

```bash
npm ci --include=dev
npm run dev
```

`npm run build` creates a static `dist/` directory that can be served by any static host. Data stays in each browser and can be reset in Settings. CSV exports contain the current local records.

## Interface languages

Choose the language in the header or in Settings. Both controls use the same browser preference. The available languages are English, Italian, French, Portuguese, Spanish, German, Dutch, Simplified Chinese, Japanese, Russian, Filipino and Swedish.

The app loads dictionaries from `src/locales/` on demand. Keep field values, record identifiers and storage keys stable when editing labels. Review the machine-translated copy with native speakers before public release.

## Local deployment check

Use the Node release in `.node-version`. Run `npm ci --include=dev`, `npm run build` and `npx wrangler dev --local` to check the static assets in `dist/` with Cloudflare response headers. The Worker name is `ec-fabxt`. No runtime credentials are required.
