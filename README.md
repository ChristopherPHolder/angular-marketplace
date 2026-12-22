# Angular marketplace

A demo of what a large enterprise Angular codebase feels like to work in: one app in an [Nx](https://nx.dev) workspace that can become any marketplace and sell anything.

It is a placeholder for now. Every library exists and is wired up, but holds only enough code to prove the structure. Data is hard-coded and nothing is stored.

## Commands

```sh
npm install
npx nx serve marketplace              # dev server on http://localhost:4200
npx nx serve-ssr marketplace          # production server on http://localhost:4000
npx nx build marketplace              # production build, reusing libraries that didn't change
npx nx run-many -t lint test build    # everything
npx nx affected -t lint test build    # only what your changes affect
npm run map                           # check the planned libraries and rewrite their docs
npx nx graph                          # see the projects and how they depend on each other
```

## Layout

The boats and horses here are placeholders. [The map](docs/map.md) shows what replaces them.

```
apps/marketplace/   The app: header, top-level routes and providers
libs/boats/         Boats for sale
libs/horses/        Horses for sale
libs/auth/          Sign-in, the current user and the route guard
libs/payments/      The bag and checkout
libs/shared/        Code with no business meaning, used by every domain
docs/               How it is structured, and why
```

## Docs

- [Architecture](docs/architecture.md): library types, domains, the lint rules that enforce them, and how to add a library
- [The map](docs/map.md): the planned areas, domains, pages and widgets
- [Connections](docs/connections.md): how the areas work together, and what a change reaches
- [Layouts and interactions](docs/layouts.md): what a market can arrange and how it behaves
- [Components](docs/components.md): every widget design, block and product kit
- [The core](docs/core.md): how configuration, widgets, the catalog and notifications work
- [White label](docs/white-label.md): what a client can change, switchable features and pluggable data sources
- [Sign-in and permissions](docs/access.md): who can see and do what, and where it is checked
- [Builds](docs/builds.md): incremental builds, when they help, and how to build from source
- [Decisions](docs/decisions/README.md): what we chose, why, and the sources behind it
