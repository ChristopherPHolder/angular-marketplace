# Builds

The app compiles its libraries together with its own code, from source, with Vite and [vite-plugin-ngp](https://push-based.github.io/vite-plugin-ngp/):

```sh
npx nx build marketplace
npx nx serve marketplace
```

Libraries have no build of their own. [Decision 31](decisions/0031-one-build-from-source.md) says why.

CI runs lint on 2 machines and the tests on 4, spread by [`tools/ci/shard.mjs`](../tools/ci/shard.mjs), and the build with its server and browser tests on one. Each run shows the seconds of every job in its summary, and nothing is shared between the jobs.

## The first download

The build fails when the first download is over 720 kB before compression, and warns from 680 kB.

Pages, widgets and fields are downloaded when a market shows them. Their names are not: each area lists its domains, widgets and actions in `libs/<area>/registration`, and the app has all of them from the start. That is what the room is for. Anything else that grows the first download needs a reason.

## How fast it is

```sh
npx nx build marketplace
npm run audit                  # Solestead and Farwharf, on a phone and a desktop
npm run audit -- harbour-lane  # or other markets
```

[`tools/audit`](../tools/audit/index.mjs) follows somebody through a market and measures every step with Lighthouse: the page load, and each click inside the app after it. Those are soft navigations, which Lighthouse only measures with [`@push-based/lighthouse-soft-navigation`](https://www.npmjs.com/package/@push-based/lighthouse-soft-navigation). It needs Chrome 149 or newer.

It prints a table, writes the reports to `dist/audit`, and fails above a [budget](../tools/audit/budgets.mjs). Network and processor are really slowed down, not estimated, so numbers differ a little each time and don't compare with PageSpeed Insights. That is why CI doesn't run it.

Each step waits until the one before has gone quiet. By then the app has prepared the pages somebody is likely to open next, so this measures a person who looks before they click.

## Server rendering

Every route is rendered on the server for each request, unless a market or the server says otherwise. The dev server does this as well. To run the production server:

```sh
npx nx serve-ssr marketplace    # http://localhost:4000
```

How a page gets to the browser can be chosen for each market and each server: [rendering](rendering.md) says how, and how it is measured.

It compresses pages, answers of the API and files as it sends them. A start page has 600 kB of HTML and arrives as 60 kB.

The server answers only the hosts in `ssr.allowedHosts` of [`vite.config.mts`](../apps/marketplace/vite.config.mts) and in `NG_ALLOWED_HOSTS`, and returns 400 for any other. Add your domain there before deploying.
