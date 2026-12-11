# Vite + shadcn Dashboard Starter

A dashboard template with sign in, sign up and a private area, built from shadcn/ui blocks.

![Dashboard](docs/screenshot.png)

> [!WARNING] Authentication is a **mock** stored in `localStorage`. Replace it before using this in production.

## Features

- [Vite](https://vite.dev), React 19 with React Compiler and TypeScript
- [shadcn/ui](https://ui.shadcn.com) blocks: `dashboard-01`, `sidebar-08`, `login-01`, `signup-01`
- [React Router](https://reactrouter.com) in data mode, with private routes and lazy loaded pages
- [React Hook Form](https://react-hook-form.com) with [Zod](https://zod.dev)
- Light and dark theme (press `d` to toggle)
- ESLint, Prettier, Husky, lint-staged, commitlint and GitHub Actions

## Getting started

Click **Use this template** on GitHub, clone your repository and run:

```bash
pnpm install
pnpm dev
```

Requires Node.js 22.22.1 or later and [pnpm](https://pnpm.io). Any valid email and password sign you in.

## Scripts

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the development server        |
| `pnpm build`        | Type check and build for production |
| `pnpm preview`      | Serve the production build          |
| `pnpm lint`         | Run ESLint                          |
| `pnpm format`       | Format with Prettier                |
| `pnpm format:check` | Check formatting                    |
| `pnpm typecheck`    | Run TypeScript                      |
| `pnpm test`         | Run the tests                       |

## Git hooks

| Hook         | Runs                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| `pre-commit` | ESLint and Prettier on staged files                                      |
| `commit-msg` | commitlint ([Conventional Commits](https://www.conventionalcommits.org)) |
| `pre-push`   | Type check and tests                                                     |

## Project structure

See [docs/architecture.md](docs/architecture.md), including how to add a feature.

## Make it yours

Change the name and `author` in `package.json`, the name in `index.html` and `src/components/app-sidebar.tsx`, and the
copyright holder in `LICENSE`.

## License

[MIT](LICENSE)
