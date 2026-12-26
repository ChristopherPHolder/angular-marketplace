# platform

One library with these parts. Import each by its own path, such as `@marketplace/platform/billing/data-access`.

- `billing/data-access`: Run the white label itself: clients, packages and releases (billing). Loads, keeps and changes it.
- `billing/feature-shell`: Run the white label itself: clients, packages and releases (billing). The routes.
- `clients/data-access`: Run the white label itself: clients, packages and releases (clients). Loads, keeps and changes it.
- `clients/feature-shell`: Run the white label itself: clients, packages and releases (clients). The routes.
- `incidents/data-access`: Run the white label itself: clients, packages and releases (incidents). Loads, keeps and changes it.
- `incidents/feature-shell`: Run the white label itself: clients, packages and releases (incidents). The routes.
- `packages/data-access`: Run the white label itself: clients, packages and releases (packages). Loads, keeps and changes it.
- `packages/feature-shell`: Run the white label itself: clients, packages and releases (packages). The routes.
- `registration`: The pages, widgets and actions of this area, by the names a configuration uses. Written by `npm run libraries`, apart from `presets.ts`.
- `releases/data-access`: Run the white label itself: clients, packages and releases (releases). Loads, keeps and changes it.
- `releases/feature-shell`: Run the white label itself: clients, packages and releases (releases). The routes.
- `source-catalog/data-access`: Run the white label itself: clients, packages and releases (source catalog). Loads, keeps and changes it.
- `source-catalog/feature-shell`: Run the white label itself: clients, packages and releases (source catalog). The routes.
