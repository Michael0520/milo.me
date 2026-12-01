# Portfolio Development

Run commands from the repository root. Use the Node version in [`.nvmrc`](.nvmrc) and follow the [workspace setup](../../README.md#local-development).

```bash
vp install
vp run michaello-portfolio#dev
```

Open `http://localhost:3000`. For a production preview, run `vp run michaello-portfolio#build` followed by `vp run michaello-portfolio#start`.

## Configuration

The site has defaults for local development. Add overrides to `apps/portfolio/.env.local` as needed.

| Variable                             | Purpose                                               |
| ------------------------------------ | ----------------------------------------------------- |
| `APP_URL`                            | Canonical URL used by site metadata and feeds         |
| `GITHUB_CONTRIBUTIONS_API_URL`       | Base URL for the GitHub contribution graph service    |
| `NEXT_PUBLIC_GTM_ID`                 | Optional Google Tag Manager container ID              |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE`     | Override the default shadcn namespace                 |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE_URL` | Registry item URL pattern with a `{name}` placeholder |

Keep environment files and credentials out of Git. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

## Test and validate

```bash
vp check
vp test
vp run michaello-portfolio#check-types
vp run michaello-portfolio#build
pnpm --filter michaello-portfolio exec playwright install chromium
CI=1 vp run michaello-portfolio#test:e2e
```

Run the Playwright install when the matching Chromium is missing. On Linux CI, the `test:e2e:install` script also installs browser system dependencies. Playwright starts the production build on port 3100. `CI=1` forces a fresh server. See [`playwright.config.ts`](playwright.config.ts) and [`e2e/`](e2e).

## Update the shadcn registry

1. Edit the source and relevant `_registry.ts` in [`src/registry`](src/registry). Add a preview in `src/registry/examples/` when the item needs one.
2. For component docs, add an MDX file under `src/features/doc/content/` with `category: components`. Use the slug from the existing registry item's `docs` URL when filling in a missing page.
3. Run `vp run michaello-portfolio#registry:build` to regenerate the registry files under `src/__registry__/` and `public/r/`.
4. Preview the component in development and review the generated diff alongside the source change.
