# Michael Lo Portfolio

This Next.js app serves [michaello.me](https://www.michaello.me). It includes a personal profile, a Daily and Tech blog, a talks archive, and a shadcn registry.

## Where to edit

- Profile, projects, and talks live in [`src/features/portfolio/data`](src/features/portfolio/data).
- MDX posts and component documentation live in [`src/features/doc/content`](src/features/doc/content).
- Navigation and site metadata live in [`src/config/site.ts`](src/config/site.ts).
- Registry source lives in [`src/registry`](src/registry). The component showcase and Blocks pages run in development, and published registry JSON is served from `/r/`.
- Slidev sources live in [`apps/slides`](../slides/README.md). The Portfolio serves the built decks under `/slides/`.

Use the [development guide](DEVELOPMENT.md) for setup, testing, and registry generation. See the [agent guide](AGENTS.md) for project-specific editing rules.

## Attribution and license

Adapted from [Chánh Đại's portfolio](https://github.com/ncdai/chanhdai.com). The Portfolio app is licensed under the [MIT License](LICENSE).
