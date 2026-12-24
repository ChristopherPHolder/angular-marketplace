# Vite builders

A prototype. It builds, serves and tests an Angular app with Vite and
[vite-plugin-ngp](https://github.com/push-based/vite-plugin-ngp), from the options the app already
has for the Angular CLI. To move a project, change the names of its builders:

| Before                                                    | After                               |
| --------------------------------------------------------- | ----------------------------------- |
| `@angular/build:application` or `@nx/angular:application` | `./tools/vite-builders:application` |
| `@angular/build:dev-server`                               | `./tools/vite-builders:dev-server`  |
| `@angular/build:unit-test` or `@nx/angular:unit-test`     | `./tools/vite-builders:unit-test`   |

They are Angular CLI builders, so both `ng` and `nx` run them. The project also needs `vite`,
`vitest` 5 and the plugin. `index.html`, `server.ts` and the output folder stay where
they are.

`viteConfig`, an option of `application`, names a Vite config to add to what the options say.

## What stops the build

`appShell`, `localize`, `loader`, `scripts`, `serviceWorker`, `subresourceIntegrity`,
`security.autoCsp`, an `index` with an input and an output, and `assets` other than one whole
folder. The builder names the ones it finds.

## What is different

- Files with a hash are called `assets/index-xc_ZG-Yc.js`, not `chunk-ABCD1234.js`. A server or a CDN
  that knows them by name needs to learn the new ones. Ours did, and no test noticed.
- Critical CSS isn't inlined, so the first paint waits for the stylesheet.
- The dev server answers 404 for a page rendered on the server if there is a `baseHref`.
- `buildLibsFromSource: false` does nothing. `build-incremental` builds the libraries and then
  compiles their source anyway. `serve-incremental` wasn't tried.
- `unit-test` ignores `buildTarget`, and runs in jsdom only.
- For any other option, such as `namedChunks` or `ssl`, the builders say that it does nothing.
