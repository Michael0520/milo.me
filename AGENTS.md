# Repository Guidelines

## Workspace layout

- `apps/portfolio` contains the Next.js site, MDX content in `src/features/doc/content/`, and Playwright specs in `e2e/`. Read the [Portfolio guide](apps/portfolio/AGENTS.md) before editing this workspace.
- `apps/slides` contains the [Slidev talk sources](apps/slides/README.md). The Portfolio serves their built output from `public/slides/`.
- `apps/website` is the Vite demo. `packages/utils` contains the TypeScript library and its unit tests.

## Build and test

Run from the repository root with the Node version in [`apps/portfolio/.nvmrc`](apps/portfolio/.nvmrc) and the pnpm version in [`package.json`](package.json).

```bash
vp install
vp run michaello-portfolio#dev
vp check
vp test
```

Follow the [development guide](apps/portfolio/DEVELOPMENT.md) for Portfolio builds, Chromium E2E, and registry generation. Use `*.test.ts` for unit tests and `*.spec.ts` for Playwright tests.

## Coding and contributions

- Match nearby TypeScript and naming conventions. Use Oxfmt and Oxlint through `vp check`.
- Update shared dependency versions in [`pnpm-workspace.yaml`](pnpm-workspace.yaml) and regenerate the root lockfile. Check [Renovate rules](.github/renovate.json) before major upgrades.
- Use Conventional Commits such as `fix(portfolio): preserve keyboard focus`. Target `main` with a PR that explains the change and lists verification. Include screenshots for visible changes.
- For task-specific guidance, see the [journal skill](.claude/skills/journal/SKILL.md), [slides skill](.claude/skills/slides/SKILL.md), and [OpenSpec workflows](.claude/commands/opsx/).

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
