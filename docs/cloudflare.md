# On Cloudflare

The marketplace also runs as one Cloudflare Worker: it draws the pages and answers `/api`, static assets hold what the browser downloads, and D1 holds what people changed. Nothing runs while nobody asks, so a demo costs the plan and nothing more.

It is the same server as in Node, built again for every request. [Decision 34](decisions/0034-a-server-for-every-request.md) says why, and what that costs.

## Run it

```sh
npx nx serve-cloudflare marketplace    # http://localhost:4300
```

That is Vite's dev server with the Worker in Cloudflare's own runtime, and a D1 database in `apps/marketplace/.cloudflare/state`. The first page takes most of a minute to compile, the next ones don't. Delete that folder to start with nothing kept.

## Deploy it

[Alchemy](https://alchemy.run) does it. [`alchemy.run.ts`](../apps/marketplace/alchemy.run.ts) says what the marketplace has at Cloudflare: the Worker, its files and the database.

- **`main` deploys itself.** After every merge, [CI](../.github/workflows/ci.yml) calls [`deploy.yml`](../.github/workflows/deploy.yml) once all checks have passed.
- **A branch, by hand.** In the Actions tab open _Deploy_, press _Run workflow_ and choose the branch. The run says where it is.

  ```sh
  gh workflow run deploy.yml --ref feat/map-search
  ```

A branch gets a stage of its own, with a Worker, an address and an empty database: `marketplace-feat-map-search.<account>.workers.dev`. So it can't touch what is live. Deploy it again and it keeps its database.

Take it away when you are done, because the free plan has room for ten databases. For a branch that is gone, give its name:

```sh
gh workflow run deploy.yml --ref feat/map-search -f action=remove
gh workflow run deploy.yml -f action=remove -f branch=feat/map-search
```

The live Worker and its database are protected: Alchemy refuses to take them away.

### Set it up for an account

1. Make an [API token](https://dash.cloudflare.com/profile/api-tokens) for the account with _Workers Scripts: Edit_, _D1: Edit_, _Secrets Store: Edit_ and _Account Settings: Read_.
2. Save it in the repository as the secret `CLOUDFLARE_API_TOKEN`, and the id of the account as `CLOUDFLARE_ACCOUNT_ID`.

That is all. Without them, a merge to `main` says that it deployed nothing, and is no failure. The first deployment also makes `marketplace-state`, a small Worker where Alchemy writes down what it has made. It is not the one Alchemy makes by default, because all projects of an account share that one, and a newer Alchemy here would lock out an older one there. A Worker and a database that are called `marketplace` already are taken over, with what is in them.

From your own machine, with the same two variables, `npx nx deploy-cloudflare marketplace` deploys a stage with your name.

### The free plan is not enough

The free plan takes the Worker, but gives each request 10 ms of CPU and ends those that often need more (error 1102). Online, the API used 40 to 190 ms and a page 300 to 1,500, so most pages fail there. The **paid Workers plan** costs 5 dollars a month, and more use costs more. So set a [spending limit](https://developers.cloudflare.com/workers/platform/spend-management/) for Workers: at the limit, all Workers of the account stop until the next month. `alchemy.run.ts` ends a request after 5 seconds of CPU. A Worker that was deployed before the upgrade keeps the old limit until it is deployed again. On a laptop, the built Worker needs less:

| Request                             | CPU    |
| ----------------------------------- | ------ |
| `/api/session`                      | 9 ms   |
| `/api/markets`                      | 12 ms  |
| `/api/markets/solestead/listings`   | 28 ms  |
| `/solestead/search/results`, a page | 64 ms  |
| `/solestead`, a page                | 100 ms |
| `/farwharf`, a page                 | 130 ms |

### How it starts

Cloudflare refuses a Worker that takes too long to start (`Script startup exceeded CPU time limit`), which happened when all of it was one file of nearly 16 MB. So [`vite.cloudflare.config.mts`](../apps/marketplace/vite.cloudflare.config.mts) makes three: `door` is read at the start, and only says whether an answer may be a kept one. `server` is read with the first answer that has to be made, and `pages`, more than half of it, with the first page. So keep what [`worker.ts`](../apps/marketplace/src/worker.ts) imports small.

## Pages that are kept

A page takes the Worker up to seconds, and is the same for everybody who isn't signed in. So a market can say how many minutes old it may be, with [`rendering.mayBeOld`](rendering.md#what-can-be-chosen), and [Cloudflare keeps](https://developers.cloudflare.com/workers/cache/) its pages and what they load.

- For a minute, an answer counts as new. After that, the next visitor still gets it at once, and Cloudflare asks for a new one behind their back. Nobody waits until it is older than the market allows.
- Somebody with a session, or any cookie that could change a page, always gets an answer made for them. [`kept-answers.ts`](../apps/marketplace/src/worker/kept-answers.ts) has the list of cookies that don't count, and what of `/api` is the same for all. A new cookie is safe without doing anything: pages with it aren't kept.
- After each deployment, everything is made again once.

`cf-cache-status` in an answer says `HIT` or `UPDATING` for what was kept, and `MISS` for what wasn't there.

## Settings

They are in [`cloudflare.config.ts`](../apps/marketplace/cloudflare.config.ts) under `env`, with the same names as [everywhere else](adopting.md#settings). `PORT`, `HOST`, `DATA_FILE`, `MARKETS_DIR` and `LIVELY` mean nothing here: made-up people would need something that runs between two requests.

A Worker has no disk, so a [market of your own](adopting.md#a-market-of-your-own) is built into it: today `mexico-marino`. For another one, name its files in [`market-files.ts`](../apps/marketplace/src/worker/market-files.ts) and its pictures in [`vite.cloudflare.config.mts`](../apps/marketplace/vite.cloudflare.config.mts).

| Setting            | Here                      | Why                                                       |
| ------------------ | ------------------------- | --------------------------------------------------------- |
| `NG_ALLOWED_HOSTS` | `localhost,*.workers.dev` | **Add your domain.** Pages are drawn for no other host    |
| `DEMO`             | `true`                    | Anybody can sign in as staff. `false` needs the two below |

Pages are sent whole here, whatever a market asks for: a Worker answers after everything a page changed is written, so sending it in parts would only cost time. `RENDERING` can still turn drawing on the server off.

`ADMIN_EMAIL` and `ADMIN_PASSWORD` don't belong in a file. Give them to the Worker in `alchemy.run.ts` as `Config.Redacted('ADMIN_PASSWORD')`, and to the workflow as secrets of the repository.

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
- **Programs that say who they are at an address of their own.** ChatGPT shows its document to no Worker. So here every program introduces itself, which Claude and ChatGPT both do by themselves.
- **`?w=` on pictures.** Static assets send the whole file.
- **Two writes at once to the same record.** The later one wins. What keeps two people from paying for the last one, or two staff from deciding the same dispute, only works inside one request.
- **The stand-ins of outside systems.** What `commerce-platform`, `payment-provider` and the others are told is gone with the request. A sign-in through `identity-provider`, as in Stockroom, doesn't hold.
- **Some names of new things.** The demo knows what a thing is called now only for kinds that the same request asked for. So an order of an account that was opened later can carry its id where the name belongs.
- **Telling visitors apart.** Who was here today is only ever in memory, so reports count somebody again with every page. Views are right.
- **Tidying up.** Registrations that never say their code, and keys for a second step that are never proven, stay in the database.

It also reads more than it needs: sessions, sent forms and second steps with each request that uses them.

[Known gaps](known-gaps.md) has the rest.
