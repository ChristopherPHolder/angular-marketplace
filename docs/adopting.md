# Using it for a real marketplace

You can run it, keep what people do and sign real people in, but **it is not ready to take money from strangers.** This page says what works, what is a stand-in, and how to replace each one.

## Run it

Needs Node 24 or newer.

```sh
npm install
npx nx build marketplace
node dist/apps/marketplace/server/server.js    # http://localhost:4000
```

Or as a container. The server is one bundle, so the image holds Node and the build, with no packages.

```sh
docker build -t marketplace .
docker run -p 4000:4000 -v marketplace-data:/data \
  -e DEMO=false -e ADMIN_EMAIL=you@example.com -e ADMIN_PASSWORD='a long one' \
  -e NG_ALLOWED_HOSTS=localhost \
  marketplace
```

Or as a Cloudflare Worker with a D1 database, where nothing runs while nobody asks: see [Cloudflare](cloudflare.md).

## Settings

All from the environment. A value that makes no sense stops the server at the start.

| Variable                        | Without it       | What it does                                                                                                           |
| ------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `PORT`, `HOST`                  | `4000`, all      | Where it listens                                                                                                       |
| `NG_ALLOWED_HOSTS`              | `localhost`      | The host names pages may be asked for, with commas. **Set your domain**                                                |
| `TRUST_PROXY`                   | `false`          | `true`, or how many proxies are in front, or their addresses                                                           |
| `LOG_LEVEL`                     | `warn`           | How bad something has to be to be logged. `info` has every request                                                     |
| `OTEL_…`                        | nothing is sent  | Where [traces](#traces) go                                                                                             |
| `DATA_FILE`                     | nothing is kept  | The SQLite file. The container uses `/data/marketplace.db`                                                             |
| `DEMO`                          | `true`           | `false` closes the demo sign-in, see [below](#sign-in)                                                                 |
| `DEMO_AGENTS`                   | `false`          | `true` lets agents work for demo people. Only on your own machine                                                      |
| `AUTH_SECRET`                   | makes its own    | Signs what agents get in with, 32 characters or more. Its own is kept with the data. Another one signs every agent out |
| `LIVELY`                        | `true`           | In a demo: `false` keeps made-up people from bidding and answering                                                     |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | needed if closed | The one staff account. The password needs 10 characters                                                                |
| `SESSION_HOURS`                 | `12`             | How long somebody stays signed in at most                                                                              |
| `SESSION_IDLE_MINUTES`          | no limit         | How long they may do nothing                                                                                           |
| `MARKETS`                       | all              | The addresses of the markets to serve, with commas                                                                     |
| `MARKETS_DIR`                   | none             | A folder with [markets of your own](#a-market-of-your-own)                                                             |
| `RENDERING`                     | up to the market | What happens to a page, see [below](#how-pages-are-sent)                                                               |
| `INTERNAL_ORIGIN`               | itself           | Where the server asks its own API while it draws a page. Rarely needed                                                 |

Behind a proxy that does TLS, set `TRUST_PROXY=1`. Without it the cookies aren't marked `Secure`, and the limit on attempts counts the proxy's address for everybody, and [agents](agents.md) don't get in.

### How pages are sent

`RENDERING` has the steps a server does with a page, with commas. Each needs the one before:

| Value                    | What a visitor gets                                                              |
| ------------------------ | -------------------------------------------------------------------------------- |
| `browser`                | An empty page. The browser draws it, and search engines see nothing              |
| `server`                 | The whole page, once everything in it is there                                   |
| `server,streaming`       | The page without the widgets that still wait for data, and each of them after it |
| `server,streaming,cache` | The same, with listing cards that were drawn for an earlier visitor              |

A market says it for itself with `rendering`, such as `{ "streaming": true }`. It can do with less than `RENDERING`, never with more. Without either, pages are drawn by the server and sent whole. [Rendering](rendering.md) says when to change that.

### Traces

The server can tell an OpenTelemetry collector what each request did, which systems it asked and how long that took. The variables are [the usual ones](https://opentelemetry.io/docs/specs/otel/protocol/exporter/), and each kind has to be turned on. Traces have the visitor's address and what they searched for, but no cookies, passwords or keys:

```sh
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 \
OTEL_TRACES_EXPORTER=otlp OTEL_METRICS_EXPORTER=otlp OTEL_LOGS_EXPORTER=otlp \
  node dist/apps/marketplace/server/server.js
```

## A market of your own

```sh
npm run new-market -- boats --name "Boats" --currency CHF
MARKETS_DIR=markets MARKETS=boats node dist/apps/marketplace/server/server.js
```

This writes `markets/boats.json`. A market looks like its **preset** (`--preset`, such as `"clean shop"`) and does business like a market that exists (`--like`): the same modules, catalog, menu, colors and sources. To differ, add a `configuration` to the file. Each section in it replaces the whole section, see [white label](white-label.md) for what there is.

The tests check every file in `markets/` like the demo markets.

A site that runs on WordPress with the Listivo theme can be copied into a folder next to the file, and the market starts with that instead of made-up data. Write a plan like [`example.json`](../tools/import-listivo/example.json) first:

```sh
npm run import-listivo -- markets/boats/import.json markets/boats
```

Sellers get a number that nobody has. With `"withPhoneNumbers": true` in the plan they keep the one behind their WhatsApp button, if the site shows it to everybody. Ask them first: whoever tries the market can call them.

It also writes `addresses.json`: where the site had each listing, seller and article. Whoever follows an old link ends up at the new page. For anything else, name it in `addresses.redirects` of the market file. An address without a market in it belongs to the market with that domain in `addresses.domains`, or to the only one the server has.

### What it starts with

A new market is filled with made-up listings, people, reviews and orders. `seeds` in the market file says otherwise, for each kind on its own:

```json
{
  "market": "boats",
  "seeds": {
    "listings": "./boats/listings.json",
    "sellers": "./boats/sellers.json",
    "categories": "./boats/categories.json",
    "reviews": "made-up",
    "orders": "empty"
  }
}
```

| Choice                    | What there is on the first day                                      |
| ------------------------- | ------------------------------------------------------------------- |
| `"./boats/listings.json"` | The list in that file. The path starts at the market file           |
| `"made-up"`               | Invented ones, about the listings and sellers the market really has |
| `"empty"`                 | None                                                                |

**What you don't name** is made up, as without `seeds`. As soon as one kind comes from a file, it is empty instead: nobody should find invented reviews next to real things. Nor does anybody invented bid, buy or answer there, whatever `LIVELY` says. Seeds always come from the `demo` source, also where the market this one is like asks another system.

- The names are those of the API: `listings`, `conversations`, `media-assets`. Any kind can come from a file.
- Every record has an `id` like `demo:12` and all that its model in `libs/entities/<kind>/model` asks for. Names of other things, such as `sellerName`, follow from the ids and can be left out.
- `categories` only need an `id`, a `name` and the `type` of listing they hold, with a `parentId` below another one.
- `users` are numbered from `demo:101`. The people to sign in as are always there, with the numbers up to 100. So is whoever a seller belongs to.
- `favourites` say what people saved: `[{ "id": "demo:1", "listings": ["demo:5"], "sellers": [] }]`, with the id of the person.
- `towns` say where something can be, each with an `id`, a `label` such as `La Paz, Baja California Sur, MX` and `coordinates`. Without them, it is where the listings are.
- Pictures go into `boats/files`. A listing names them as `/market-files/boats/sloop.jpg`.

**A mistake stops the server at the start**, and it says which record it is and what to look at: a file that isn't there, half a record, a listing of a seller who doesn't exist.

[`markets/north-pier.json`](../markets/north-pier.json) is a small market with seeds, to try and to copy from:

```sh
MARKETS_DIR=markets MARKETS=north-pier node dist/apps/marketplace/server/server.js
```

Seeds are the first day. With `DATA_FILE`, what people changed since wins over them.

Without `seeds`, a market that has a folder with a `listings.json` starts with what a copied site left there.

**Real data stays out of git.** Folders in `markets/` are ignored, apart from the example, because what was copied belongs to real people. Keep the market file out of it as well if it names a real business.

Where a widget asks for the id of a category, such as `demo:2`, that is an id of the made-up data. With data of your own it is another one.

Staff can also open a market in the studio. With `DATA_FILE` it is still there after a restart, as is what they publish. A published version then wins over what the code or the file says.

## What works

- Every page and flow of the demo, rendered on the server.
- Permissions are checked on the server for every request, see [access](access.md).
- Session cookies scripts can't read, protection against forged requests, limits on attempts, two-step sign-in with an authenticator app.
- With `DATA_FILE`: what people change in the data (listings, orders, offers, bookings, messages and the rest of the `demo` source), accounts, teams, sessions, second steps, unfinished sign-ins, limits on attempts, uploaded pictures, sent forms, groups, held seats, history, audit log, published versions and markets opened in the studio.
- With `DEMO=false`: only accounts with a password get in. Passwords are stored as salted PBKDF2 hashes, sessions by the hash of their token.

## What is a stand-in

### Storage

`Storage` ([`toolkit/storage`](../libs/toolkit/storage/src/lib/storage.ts)) is named lists of JSON values. There are three: in memory, for tests and the demo, [SQLite](../libs/server/storage-file/src/lib/sqlite-storage.ts), which comes with Node, and [what one request read from a database](../libs/server/storage/src/lib/snapshot.ts), for [Cloudflare](cloudflare.md).

**Its limits.** One server process only: it reads into memory and two would not see each other. No transactions across lists, no migrations, no search inside the database. Secrets for two-step sign-in, and tokens of an identity provider, are in the file unencrypted, so protect it and its backups. Back it up while the server is stopped, with the `-wal` file next to it.

**Still only in memory**, so gone after a restart:

- the stand-ins of outside systems (`commerce-platform`, `identity-provider`, `payment-provider` and the others)

Views and clicks are written every 10 seconds, so a crash loses the last ones. A person is told apart from others for a day only, and only in memory.

**To replace it:** for one server, have more places take a `Storage`. For more than one, this is the wrong shape: write sources against a real database, one contract at a time, and give `Sessions` a shared store.

### Sign-in

With `DEMO=true`, the default, **anybody can sign in as staff**. Never put that online with anything real in it.

With `DEMO=false` the demo people can't sign in, markets that name `identity-provider` use our own accounts, and you have one administrator. What is missing:

- **No e-mail.** Codes to open an account or get back into one are written to the server's log. Pass a real `sendCode` in [`server.ts`](../apps/marketplace/src/server.ts) that calls your mail service.
- **One staff account.** There is no way to invite more staff.
- Closing an account records the wish and doesn't delete the account.
- No passkeys that survive, no social sign-in, no check against leaked passwords.

**To use an identity provider:** write a source that fulfils `AuthenticationSource` ([contract](../libs/core/authentication/contract/src)), as [`identity-provider`](../libs/sources/identity-provider) does against its stand-in, and name it in a market's `sources`. The closed mode removes that name again, so change `withOwnAccounts` in [`own-markets.ts`](../apps/marketplace/src/server/markets/own-markets.ts) too.

### Payment

**No money moves.** Nothing asks for a card. An order is marked paid in the data. The `payment-provider` source talks to an API that we made up, answered from memory.

**To replace it:** write the adapters of `payment`, `payout`, `invoice` and `claim` for your provider, let the provider's own page or fields take the card details, and confirm payment from its signed webhooks, never from the browser. Money also needs things this demo doesn't have: idempotent order creation, refunds that reach the provider, taxes that somebody checked, and accounting records that can't be changed.

### Mail and notifications

Nothing is sent. Notifications show in the app. Write a `notifications` source for your mail, text or push service, in place of [`message-provider`](../libs/sources/message-provider)'s stand-in, and a `sendCode` as above.

### Data and outside systems

Every market is filled with a made-up world. With [`seeds`](#what-it-starts-with) it starts with things of its own, or with nothing. Records nobody touched are made again at each start, with dates relative to that start.

For real data, write sources that fulfil the contracts in `libs/entities/<entity>/contract` and name them in the market's `sources`, see [white label](white-label.md#sources-where-the-data-comes-from). Whatever a market doesn't name still comes from `demo`, so name all you use. Search, maps, media hosting, shipping, reviews, support and reporting are stand-ins in the same way, and every adapter here was written against an invented API.

## Before going online

**Security**

- The content security policy has no rule for scripts, because Angular writes some into the page.
- Nobody outside has tested it for security. Get that done.
- Limits on attempts are per process and start again with it. There is no limit on requests in general: put one in the proxy.
- Terminate TLS in front. The server itself speaks plain HTTP.

**Accessibility.** Components use semantic elements, labels and visible focus, and a browser test checks that nothing on the start pages is cut off or covered. **Nobody has audited it against WCAG**, with a screen reader or with an automated checker. Where the law asks for it, as in the EU, do that first.

**Law and privacy.** There are no terms, privacy notice or imprint that a lawyer wrote, and no tool to export or delete everything about a person.

**Running it.** One process. `GET /api/markets` answers when it is up. It stops cleanly on `SIGTERM`. There are no metrics or traces, and errors only reach the log.

**License.** `package.json` says MIT and there is no `LICENSE` file. Ask the owner before you use the code. The pictures of the demo are in `apps/marketplace/public/demo`, with a `credits.txt` in each folder. The sneakers and the cars are renders of models under CC BY 4.0: whoever keeps those pictures keeps the credits too. All other pictures are free of any condition (CC0). Some of the tractors are photographs with the real maker's name on them.

See also [known gaps](known-gaps.md) and [later](later.md).
