# Claude Code Guide

Start with the [repository README](README.md) for workspace commands and contributor conventions. Read [AGENTS.md](AGENTS.md) for Vite+ usage and [the Portfolio agent guide](apps/portfolio/AGENTS.md) for rules under `apps/portfolio`.

## Project workflows

- Portfolio configuration, browser tests, and registry generation are documented in the [development guide](apps/portfolio/DEVELOPMENT.md).
- Use the [journal skill](.claude/skills/journal/SKILL.md) for personal and technical journal posts.
- Use the [slides skill](.claude/skills/slides/SKILL.md) for talk decks and their published output.
- Use the [OpenSpec commands](.claude/commands/opsx/) when working with a change under [`openspec/changes`](openspec/changes/).

## Adapting upstream changes

Review the [original portfolio](https://github.com/ncdai/chanhdai.com) for changes worth adapting. Check `git remote -v` before fetching an `upstream` remote. Apply relevant changes within `apps/portfolio` and keep workspace settings and the lockfile at the repository root.

## CI and dependency automation

- [CI](.github/workflows/ci.yml) runs repository checks, Portfolio type checking, a production build, and Chromium E2E for build-affecting changes. The `done` job aggregates results. [CodeQL](.github/workflows/codeql.yml) scans JavaScript and TypeScript separately.
- [Renovate](.github/renovate.json) manages registry dependencies and pnpm catalogs. Its [lockfile workflow](.github/workflows/renovate-lockfiles.yml) regenerates the root lockfile. [Dependabot](.github/dependabot.yml) handles GitHub Actions.
- [Release Please](.github/workflows/release.yml) updates the release version and changelog. Automation that opens PRs uses the scoped GitHub App token configured in the workflow so required checks can run.
- Keep GitHub Actions pinned to commit SHAs and grant workflow permissions per job. [zizmor](.github/workflows/zizmor.yml) checks workflow configuration.
