# On Cloudflare

The marketplace also runs as one Cloudflare Worker: it draws the pages and answers `/api`, static assets hold what the browser downloads, and D1 holds what people changed. Nothing runs while nobody asks, so a demo costs the plan and nothing more.

It is the same server as in Node, built again for every request. [Decision 34](decisions/0034-a-server-for-every-request.md) says why, and what that costs.

## Run it

```sh
npx nx serve-cloudflare marketplace    # http://localhost:4300
```

That is Vite's dev server with the Worker in Cloudflare's own runtime, and a D1 database in `apps/marketplace/.cloudflare/state`. The first page takes most of a minute to compile, the next ones don't. Delete that folder to start with nothing kept.

## Deploy it

You need a Cloudflare account on the **paid Workers plan**, 5 dollars a month. The free one takes the Worker, but gives each request 10 ms of CPU and ends those that often need more (error 1102). Measured with the built Worker on a laptop:

| Request                             | CPU    |
| ----------------------------------- | ------ |
| `/api/session`                      | 9 ms   |
| `/api/markets`                      | 12 ms  |
| `/api/markets/solestead/listings`   | 28 ms  |
| `/solestead/search/results`, a page | 64 ms  |
| `/solestead`, a page                | 100 ms |
| `/farwharf`, a page                 | 130 ms |

```sh
npx cf auth login
npx nx deploy-cloudflare marketplace
```

`deploy-cloudflare` builds to `apps/marketplace/.cloudflare/output` and runs `cf deploy --prebuilt` there. To see what would go up without sending it:

```sh
npx nx build-cloudflare marketplace
cd apps/marketplace && npx cf deploy --prebuilt --dry-run
```

The database is named in [`cloudflare.config.ts`](../apps/marketplace/cloudflare.config.ts) by its name, `marketplace`, and Cloudflare makes one for a binding without an id. Should a deploy ask for it, `npx cf d1 create marketplace` makes it by hand. Its one table comes with the first request.

**Nobody has deployed this yet.** The build, the dry run and the built Worker with a local D1 were tried. How long the Worker takes to start at Cloudflare, and how much memory a page needs there, only a real deployment shows.

## Settings

They are in [`cloudflare.config.ts`](../apps/marketplace/cloudflare.config.ts) under `env`, with the same names as [everywhere else](adopting.md#settings). `PORT`, `HOST`, `DATA_FILE`, `MARKETS_DIR` and `LIVELY` mean nothing here: made-up people would need something that runs between two requests.

| Setting            | Here                      | Why                                                       |
| ------------------ | ------------------------- | --------------------------------------------------------- |
| `NG_ALLOWED_HOSTS` | `localhost,*.workers.dev` | **Add your domain.** Pages are drawn for no other host    |
| `DEMO`             | `true`                    | Anybody can sign in as staff. `false` needs the two below |

`ADMIN_EMAIL` and `ADMIN_PASSWORD` are secrets, so they don't belong in a file:

```sh
npx cf workers secrets update ADMIN_PASSWORD --worker marketplace --text 'a long one'
```

## One market for a site

Every market has its address: `/solestead/search`. A site can also be one market, with addresses that leave it out: `/search`.

- **A header.** `X-Market: solestead` on a request makes it a page of Solestead. Put a proxy or a Worker in front that adds it for a domain, and `sneakers.example` is Solestead for everybody.
- **A cookie.** `/?market=solestead` sets `market=solestead` for a year, and `/?market=` takes it away. This is for looking at one deployment as one market after the other.

The header counts more than the cookie, and a market that doesn't exist counts as none. With a cookie, a link to `/farwharf/search` changes the choice, so links between markets go on working. The old address of a page leads to the new one: `/solestead/search` to `/search`.

The server writes the market on `<html data-market>`, and the browser's router puts it back in front of every address it sees ([`chosen-market.ts`](../libs/core/navigation/data-access/src/lib/chosen-market.ts)). Nothing else in the app knows.

The Node server does the same.

## What it doesn't do

- **Live updates.** `/api/events` answers 204, so a new bid or message shows with the next load.
- **Anything by itself.** What the Node server does on a clock doesn't run: ending auctions, passing over a winner who doesn't pay, reminders, workflows that wait or have a schedule. A Cron Trigger could ask for it.
- **Big pictures.** An upload is a record in D1, and a record is 2 MB at most.
- **`?w=` on pictures.** Static assets send the whole file.
- **Two writes at once to the same record.** The later one wins. What keeps two people from paying for the last one, or two staff from deciding the same dispute, only works inside one request.
- **The stand-ins of outside systems.** What `commerce-platform`, `payment-provider` and the others are told is gone with the request. A sign-in through `identity-provider`, as in Stockroom, doesn't hold.
- **Some names of new things.** The demo knows what a thing is called now only for kinds that the same request asked for. So an order of an account that was opened later can carry its id where the name belongs.
- **Telling visitors apart.** Who was here today is only ever in memory, so reports count somebody again with every page. Views are right.
- **Tidying up.** Registrations that never say their code, and keys for a second step that are never proven, stay in the database.

It also reads more than it needs: sessions, sent forms, second steps and every uploaded picture with each request that uses them.

[Known gaps](known-gaps.md) has the rest.
