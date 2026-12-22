# Building a library

How the code is written, for people and for agents. [Architecture](architecture.md) says which library may use which, and [the map](map.md) lists them all.

## Start from the plan

Every library is listed in [`tools/map/map.json`](../tools/map/map.json). One command creates the files around it, or refreshes them:

```sh
npm run libraries -- design-system/button   # create what starts with this path
npm run libraries                           # refresh all: dependencies, tags, TypeScript paths
npm run libraries -- --check                # change nothing, fail if something is out of step
```

It never touches `src` once that exists. It fails when code imports a library that the map doesn't allow. `toolkit` and `design-system` are free to use everywhere above them, so the map doesn't list those imports.

A library tagged `origin:generated` has code written by the generator. Remove the tag before changing it by hand, or your changes are overwritten.

## Rules for the code

- Follow the [Angular style guide](https://angular.dev/style-guide): signals, `input()` and `output()`, `inject()`, native control flow, `@Service()`, no `Component` or `Service` suffix, `protected` for what only the template uses, `readonly` wherever possible.
- One file per class, in `src/lib/<name>/<name>.ts` with its `.html`, `.scss` and `.spec.ts`. A template of a few lines can stay inline. Export the public parts from `src/index.ts`.
- Selectors start with the library's prefix: `ds-button`, `core-widget-host`, `listing-gallery`.
- Between 50 and 600 lines per library, tests included. No filler: every line does something a real app needs.
- Never import another library through a relative path.
- Made-up names and data only. Nothing from a real person, client or listing.

## Colors, sizes and movement

Components use these CSS variables and never a fixed color. A market sets them in its theme.

| Variables                                                                                                                                                                                                         | For                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `--color-primary`, `--color-on-primary`, `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-success`, `--color-warning`, `--color-danger`, `--color-focus` | Colors                                                              |
| `--radius`, `--shadow`                                                                                                                                                                                            | Corners and depth                                                   |
| `--space`                                                                                                                                                                                                         | The unit of distance, 4px by default: `calc(var(--space) * 3)`      |
| `--font-body`, `--font-heading`                                                                                                                                                                                   | Fonts                                                               |
| `--motion`                                                                                                                                                                                                        | How long a movement takes. `0s` for people who asked for less of it |

## Phone and desktop

- **Small parts adapt by themselves**, with container queries, to the space they get.
- **Frames, page templates and arrangements have two versions**, `phone` and `desktop`, in separate files that load separately. They aren't the same thing squeezed: a phone gets bottom sheets, sticky bars and swiping, a desktop gets columns, hover and keyboard shortcuts.
- The phone version works from 320px wide, with touch targets of at least 44px and nothing that needs hovering.
- The server guesses the screen from the request, and the browser corrects it.

## Text

Write English in the template and put it through the `text` pipe from `core/localization/ui`: `{{ 'Add to bag' | text }}`. The English text is the key a market replaces it by. Prices go through `money`, dates through `date`.

`design-system` doesn't know about markets. It takes every text as an input or as content, with no default.

## Loading data

- Always through a repository in `data-access`, which uses `ApiClient`.
- With `resource()`, and with an `id` that says exactly what it holds, such as `` `listing:${id}` ``. The server sends the loaded value along, so the browser starts with it instead of loading again.
- Show all of: loading (a skeleton of the same size), empty, failed (with a way to try again) and loaded.

## Widgets

A widget gets what it was placed with from `injectWidget()`, at construction:

```ts
export class GalleryWidget {
  private readonly widget = injectWidget<GalleryOptions>();
  protected readonly design = this.widget.design ?? 'thumbnails-below';
}
```

It never assumes which page, slot or neighbor it has. It asks for things to happen with `Actions`, and says things happened with `Notifications`.

## How core libraries fit together

`ui` may not import `data-access`. When it needs a service that does real work, `util` holds an abstract class with that name (`WidgetRegistry`, `Actions`, `ApiClient`), `data-access` extends it, and a `provideX()` function connects the two. State without outside effects (`MarketStore`, `Session`, `Notifications`) lives in `util` directly.

## Tests

Follow the [`angular-testing` skill](../.claude/skills/angular-testing/SKILL.md): it is this repo's testing guide.

- Every library with code has tests. Only `contract` libraries, which hold nothing but types, may go without.
- Test what a person or caller can see: a component through the DOM, a service through its public methods.
- Use the real thing by default. Fake only what leaves the browser, with the fakes in the `testing` libraries.
- Three to eight tests for most libraries. Each covers one behavior that could really break. No "it creates the component" tests.
- We run in jsdom, which has no layout, `matchMedia`, `IntersectionObserver` or `showModal()`. Check that such an API exists before calling it, so the component also survives the server and old browsers.
- A `testing` library is only imported by specs.

## Checking your work

```sh
npx nx run-many -t lint test build -p design-system-button,design-system-card
npx prettier --write libs/design-system/button
```

## Several people or agents at once

- Stay in the folders you own. Don't edit `tools/`, the root files or another library to make yours work: say what is missing instead.
- Commit often, only your own folders, one commit per small group of libraries: `git add libs/x && git commit -m "feat: …" -- libs/x`. If git says the index is locked, wait a second and try again.
- Run `npm run libraries` before committing, so `package.json` and `project.json` match the code.
- Never use `git stash`, `git reset`, `git checkout <file>` or `git add -A`: they touch other people's work.
