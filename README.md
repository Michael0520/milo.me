# Michael Lo's Portfolio

This pnpm workspace contains Michael Lo's [portfolio and blog](https://www.michaello.me), the Slidev talks published on the site, a Vite demo app, and a small TypeScript library. The portfolio is adapted from [Chánh Đại's portfolio](https://github.com/ncdai/chanhdai.com).

## Repository structure

| Path                                         | Purpose                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------- |
| [`apps/portfolio`](apps/portfolio/README.md) | Next.js site, MDX articles, personal data, shadcn registry, and Playwright tests |
| [`apps/slides`](apps/slides/README.md)       | Slidev source decks and shared presentation assets                               |
| `apps/website`                               | Standalone Vite demo app                                                         |
| [`packages/utils`](packages/utils/README.md) | TypeScript library and its unit tests                                            |
| `docs/talks`                                 | Standalone talk material                                                         |
| `openspec`                                   | Feature proposals, designs, and specifications                                   |

## Local development

Use the Node 24 version in [`apps/portfolio/.nvmrc`](apps/portfolio/.nvmrc), the pnpm version in [`package.json`](package.json), and the [Vite+ CLI](https://viteplus.dev/). Run these commands from the repository root.

```bash
vp install
vp run michaello-portfolio#dev
vp check
vp test
```

The Portfolio app runs at `http://localhost:3000` by default. Use `pnpm run dev` to start the Vite demo instead. See the [Portfolio development guide](apps/portfolio/DEVELOPMENT.md) for configuration, builds, Playwright, and registry generation. See the [Slidev guide](apps/slides/README.md) to preview or build talks.

## Contributing

- Match the surrounding code style. Oxfmt and Oxlint run through `vp check`. Run `vp check --fix` when you intend to apply fixes.
- Put unit tests in `*.test.ts` files and Portfolio browser tests in `apps/portfolio/e2e/*.spec.ts`.
- Change shared versions in [`pnpm-workspace.yaml`](pnpm-workspace.yaml) and update the root lockfile. Check [Renovate's rules](.github/renovate.json) before major toolchain upgrades.
- Use Conventional Commits, for example `fix(portfolio): preserve keyboard focus`. Open a PR against `main`, describe the change and verification, link related issues when available, and include screenshots for visual changes.
