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

## Server rendering

Every route is rendered on the server for each request. The dev server does this as well. To run the production server:

```sh
npx nx serve-ssr marketplace    # http://localhost:4000
```

It compresses pages, answers of the API and files as it sends them. A start page has 600 kB of HTML and arrives as 60 kB.

The server answers only the hosts in `ssr.allowedHosts` of [`vite.config.mts`](../apps/marketplace/vite.config.mts) and in `NG_ALLOWED_HOSTS`, and returns 400 for any other. Add your domain there before deploying.
