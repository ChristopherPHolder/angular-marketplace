# Customisation for specific people

The [backend configuration](white-label.md) says what a market is. On top of it,
a setting can differ for a group of users and then for one person:

```
market  →  group  →  group  →  person
```

A later layer wins. Objects are combined, lists and single values are replaced,
which is the rule configuration layering already follows.

## Subjects

Everything set is a small document under a **subject**.

| Subject                       | Holds                                         | The person may write it |
| ----------------------------- | --------------------------------------------- | ----------------------- |
| `display`                     | reading preferences, such as `density`        | yes                     |
| `layout:<page>`               | widgets hidden, their order, saved layouts    | yes                     |
| `table:<name>`                | columns, their order, saved searches          | yes                     |
| `widget:<area/domain/widget>` | options of a widget, and `choices` made on it | yes                     |
| `prices`                      | `percentOff` and `label`                      | no                      |
| `features`                    | widget name → `false` switches it off         | no                      |
| `content:<name>`              | content picked for somebody                   | no                      |

The server answers 403 to a person who writes one of the last three. One
document is at most 16 KB, and one person has at most 100 of them.

## Where it is

| Part                             | Does                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `core/configuration/util`        | layers, `resolveSubject`, `PersonalStore`              |
| `core/configuration/data-access` | loads the layers and saves choices                     |
| `server/personalisation`         | keeps groups and settings, the endpoints, group prices |
| `operations/personalisation`     | the pages an operator edits them on                    |

`providePersonalisation()` in the app starts the loader. Without it,
`PersonalStore` is empty and everything is as the code and the market have it, so
a widget or a test needs no setup.

A visitor's own choices stay in their browser. A signed-in person's are kept by
the server and follow them to other devices.

### Endpoints

All are under `/api/markets/<market>/personal`.

| Request                                           | For                                     |
| ------------------------------------------------- | --------------------------------------- |
| `GET /`                                           | the layers of whoever asks              |
| `PUT` `DELETE /own/:subject`                      | their own choices; signed in only       |
| `GET /operator`                                   | groups and settings                     |
| `GET /operator/people/:id`                        | what one person gets                    |
| `PUT` `DELETE /operator/groups/:id`               | a group and its members                 |
| `PUT` `DELETE /operator/settings/:owner/:subject` | `market`, `group:<id>` or `person:<id>` |

The operator requests need `operations.personalisation.view` or `.manage`, and
changes are written to the audit log.

## Server rendering and caches

Nothing personal may reach output that is kept for everybody.

- A page is publicly cacheable only for a request without a session cookie. With
  one it is `private, no-store`.
- A visitor's layers hold the market layer only, so there is nothing personal to
  render for them. Choices kept in their browser are applied after hydration.
- API answers are `no-store` unless a route says otherwise.
- The layers handed from server to browser are keyed by market and user id.

Keep it this way: don't read `PersonalStore` into anything that is cached by
address alone, on the server or before it.

## What it changes

**Arranging pages.** Every page applies the `layout:<page>` of whoever looks.
`<core-page-layout page="…" canArrange>` also offers the panel to hide, move and
save layouts. The seller, buyer and insights home pages have it. Widgets are
remembered by name, so a market can change its layout and new widgets still
appear.

**Tables.** `<core-record-table keepAs="reports">` offers columns and saved
searches under `table:reports`. Reports, disputes and fraud alerts have it.

**Groups as audiences.** A group's id counts as an audience in a layout's
`when.audiences`. The studio doesn't list groups as choices yet.

**Prices.** A group's `percentOff` is shown in the buy box, and the server
applies it to the order lines when the order is placed. The browser is not
trusted for it.

**Density and reading.** Spacing (`comfortable` or `compact`) follows the
account. Text size, contrast and the like stay per device; a market or group can
still set the starting point for them in `display`.

**Operator pages.** `/<market>/operations/personalisation` lists the groups.
There an operator edits members, price terms, spacing, picked listings and
switched-off widgets, for a group or one person. Other subjects, such as a
group's starting layout or table, can be set through the endpoints only.

## How a widget opts in

**Options: nothing to do.** The widget host lays `widget:<name>` from all layers
over the options of the placement. A group that gets
`widget:discovery/recommendations/widget-recently-viewed` = `{ "count": 12 }`
gets twelve. `features` switches a widget off the same way, and its fallback is
shown instead. That hides it; it does not take away any permission.

**Choices made on the widget:**

```ts
protected readonly own = injectPreferences(({ count }) => Number(count));
// own() reads all layers; own.choose({ count: 12 }) saves the person's share.
```

See `widget-recently-viewed`.

**Another subject**, such as picked content:

```ts
private readonly store = inject(PersonalStore);
protected readonly picks = personalSetting(this.store, 'content:picks', readPicks);
// picks(), picks.from('heading'), picks.change({...}), picks.reset()
```

See `widget-picked-for-your-group`. The `read` function has to make sense of
anything stored, also by an older version or typed by an operator.

A new kind of subject is added in `core/configuration/util/src/lib/personal-layers.ts`:
its name in `SUBJECT_NAME`, and in `OWN_KINDS` if people may set it themselves.

**What somebody saved**, listings and sellers, is the subject `saved`. It is theirs alone: no group or market can set it.

With `DATA_FILE`, what people chose themselves is still there after a restart. Groups and what they get are not.

## Trying it

Every market starts with two groups. The password of the demo accounts is `demo`.

| Who                        | Is            | Gets                                |
| -------------------------- | ------------- | ----------------------------------- |
| `ada.field@mail.invalid`   | in `regulars` | picked listings on the landing page |
| `milo.brandt@mail.invalid` | in `trade`    | 5% off, compact spacing             |
| `noor.vale@mail.invalid`   | staff         | the operator pages                  |

The picked listings are placed in the Solestead and Wohnhafen markets.

## Limits

- The server keeps all of it in memory, like the rest of the demo. A restart
  brings back the two groups.
- Spacing and saved arrangements are applied in the browser, so a page can move
  once after the first paint where the server didn't know them.
- What a visitor chose is not moved into the account at sign-in.
