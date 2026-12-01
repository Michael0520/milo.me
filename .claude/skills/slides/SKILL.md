---
name: slides
description: Edit, build, and verify Slidev talk decks in this monorepo. Use for deck source changes, published slide builds, and updates to the Talks page.
metadata:
  author: michaello
  version: "1.0"
---

# Slidev Talks

Read the [Slidev workspace guide](../../../apps/slides/README.md) for the date-to-slug mapping, commands, and publication workflow.

## When editing a deck

- Edit the dated `apps/slides/<YYYY-MM-DD>/src/` directory. For a new talk, use an existing deck as a reference for its Slidev config and asset layout.
- Preserve the public slug and the Portfolio's deep-link rewrite. Use the deck's build script to regenerate the matching directory in `apps/portfolio/public/slides/`.
- Check the rendered deck in a browser, including console errors, a deep-link reload, and shared images. If you are only validating a build, send the Slidev output to a temporary directory.
- To test the rebuilt deck at its public path, use a minimal temporary Next.js app with the Portfolio's `next.config.ts` and the rebuilt deck at `public/slides/<slug>/`. Reuse installed dependencies. Keep `.env*` and other local settings outside the temporary app.
- If Chromium reports `Wake Lock permission request denied`, check that the deck renders with the default permissions. Rerun with `screen-wake-lock` granted to check for other browser errors.
- If the closed Go To dialog shows the autocomplete list, check the existing workaround in [the 2026-07-18 stylesheet](../../../apps/slides/2026-07-18/src/style.css). Apply it only when the issue reproduces and check that the open dialog still works.
