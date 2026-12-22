# The generator

Writes the libraries nobody wrote by hand, from [the plan](../map/map.json). `index.mjs` explains how to run it. The code it writes follows [docs/building.md](../../docs/building.md) like any other code: no filler, real behavior, real tests.

## Names other libraries rely on

The names below are a contract between the generators, the app and handwritten code.

| Library                           | Exports                                                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fields/<type>`                   | One component per surface: `<Type>Display`, `<Type>CardLabel`, `<Type>Filter`, `<Type>FormInput`, `<Type>ComparisonCell`, `<Type>TableCell`, `<Type>Settings` |
| `entities/<entity>/model`         | `interface <Entity>` with `id` (`source:id`), `<Entity>Draft`, statuses with labels, rules as plain functions                                                 |
| `entities/<entity>/contract`      | `interface <Entity>Source extends DataSource<<Entity>, <Entity>Draft>` plus what is special about it                                                          |
| `entities/<entity>/data-access`   | `<Entity>Repository implements <Entity>Source`, talking to `markets/<market>/<entities>`                                                                      |
| `entities/<entity>/ui`            | `<Entity>Card`, `<Entity>Row`, … one per view in the plan, each with `<entity> = input.required<<Entity>>()`; the skeleton has none                           |
| `entities/<entity>/testing`       | `<entity>Mother` with `.build(changes?)` and `.list(count)`, `<Entity>RepositoryFake`, `provide<Entity>RepositoryFake()`                                      |
| `sources/<source>/<thing>`        | `create<Source><Thing>Source(market, connection)`                                                                                                             |
| `<area>/<domain>/data-access`     | `<Domain>Store`; for each action the plan sends here, a handler named after it: `bag.add` → `bagAdd: ActionHandler`                                           |
| `<area>/<domain>/ui`              | Its small parts                                                                                                                                               |
| `<area>/<domain>/feature-<page>`  | `<Page>Page`; a detail page takes the route parameter `id`                                                                                                    |
| `<area>/<domain>/widget-<widget>` | `<Widget>Widget`                                                                                                                                              |
| `<area>/<domain>/feature-shell`   | `routes: Routes`; the first page at `''`, the others at their slug, detail pages with `/:id`                                                                  |

Names come from `names.mjs`: `pascal('360 view')` is `View360`.

- **Plural in addresses:** `entities.mjs` decides, such as `categories`.
- **Page names** in the configuration are full paths: `listing/details/listing-details`. So are widget names: `listing/details/gallery`.
- **Context:** a page about one thing passes `{ <entity>Id: id }`, such as `{ listingId: 'demo:12' }`.
- **The app** mounts a domain at `/:market/<area>/<domain>`.
- **Requests** go to `/api/markets/:market/<entities>`: `GET` with the parameters of `toQueryParams()` or `?ids=a,b`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`.

## Making a generated library yours

Remove `origin:generated` from the tags in its `project.json`. From then on the generator leaves it alone.
