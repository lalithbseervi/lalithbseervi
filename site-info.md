The site is built with Quartz 5 and published as a static site. Content lives in `content/` as Markdown and the presentation is customised through `quartz/styles/custom.scss` and `quartz.config.yaml`.

## Development

Requirements: Node.js 22+ and npm 10.9+.

```bash
npm ci
npx quartz plugin install --from-config
npx quartz build --serve
```

The local site is served at `http://localhost:5000` by default.

## Content

- `/` — dashboard homepage
- `/about` — introduction and background
- `/projects` — project portfolio
- `/now` — current activities
- `/now/history` — immutable Now snapshots
- `/garden` — technical notes and learning
- `/bookmarks` — curated resources

To publish a new Now snapshot:

```bash
npm run now:snapshot
```

The command creates a dated Markdown snapshot and refuses to overwrite an existing snapshot. Set `NOW_SNAPSHOT_DATE=YYYY-MM-DD` when publishing for a specific date.

## Validation

```bash
npx tsc --noEmit
npm test
npx quartz build
```

Pushes to `main` run [`.github/workflows/site.yml`](.github/workflows/site.yml), which builds the site and deploys `public/` to Cloudflare Pages. Configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets before enabling production deployment.