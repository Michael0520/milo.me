# Slidev Talks

Talk sources live under `<YYYY-MM-DD>/src/slides.md`. The Portfolio serves the built decks as static files from `apps/portfolio/public/slides/<slug>/`.

## Published routes

The build scripts in [`package.json`](package.json) map each date to a public slug. Keep published slugs stable so existing links work.

| Deck source folder | Public slug |
| --- | --- |
| `2025-06-29` | `jsdc-meetup-2025` |
| `2025-11-29` | `jsdc-2025` |
| `2025-12-05` | `code4taiwan-summit-2025` |
| `2026-07-18` | `v-taiwan-2026` |

## Preview and build

From the repository root, run the script for the deck you want to work on.

```bash
pnpm --filter slides run dev
pnpm --filter slides run dev:2025-11-29
pnpm --filter slides run build:2026-07-18
pnpm --filter slides run build
pnpm --filter slides run export:2026-07-18
```

Preview runs on port 3030 and defaults to the 2026-07-18 deck. Each build uses `--base /slides/<slug>/` and writes the deck under the matching Portfolio directory. Export writes to `apps/slides/dist/`. The Slidev workspace has its own Vite 7 dependency in the `slides` catalog.

To check a build without replacing the published files, pass a temporary output directory to Slidev.

```bash
deck_output=$(mktemp -d)
pnpm --filter slides exec slidev build 2026-07-18/src/slides.md --base /slides/v-taiwan-2026/ --out "$deck_output"
```

## Add or update a talk

1. Edit the dated deck directory. Put shared assets in [`shared/images`](shared/images) and reference them as `/shared/images/<file>`. Decks expose them through a `src/public/shared` symlink targeting `../../../shared`. Put deck-specific assets in its `src/public/`.
2. For a new deck, add `dev:<date>`, `build:<date>`, and `export:<date>` scripts. Add the new build to the aggregate `build` script.
3. Build the deck and add or update its entry in [`talks.ts`](../portfolio/src/features/portfolio/data/talks.ts). Verify the Portfolio route `/slides/<slug>/`, a deep-link reload such as `/slides/<slug>/3`, and the shared images.
4. Include the source and rebuilt output in the same PR.

The `afterFiles` rewrite in [`next.config.ts`](../portfolio/next.config.ts) serves the deck entry point for deep links. The rewrite runs after static asset lookup so asset requests can resolve directly.
