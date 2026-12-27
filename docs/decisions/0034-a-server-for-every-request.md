# 34. On Cloudflare, every request gets a server of its own

Status: accepted.

## Context

The demos should cost close to nothing while nobody looks at them, and go on working when many do. A Cloudflare Worker does both, but it is not there between two requests, and there can be any number of it at once.

Our server was written for the opposite: one Node process that reads a SQLite file into memory at the start and keeps everything there. `Storage` answers at once, without a promise, and every source and service counts on that.

Two ways to get there:

- **Make `Storage` asynchronous**, and with it every source, every service and every test that reads or writes something. That is most of the server.
- **Build the server again for every request**, on what the database has. We measured it: all layers, the router and one market take about 3 ms, a listing 8 ms and a list of listings 21 ms.

## Decision

The second. The marketplace has two entries, and both run the same `marketplace()`:

- [`server.ts`](../../apps/marketplace/src/server.ts) is the Node server as before: one process, a SQLite file.
- [`worker.ts`](../../apps/marketplace/src/worker.ts) is a Cloudflare Worker, built by [`vite.cloudflare.config.mts`](../../apps/marketplace/vite.cloudflare.config.mts) with vite-plugin-ngp and Cloudflare's Vite plugin. It runs in their runtime in the dev server too.

In the Worker, [`marketplaceAnew`](../../apps/marketplace/src/server/marketplace-anew.ts) answers each request like this:

1. **Read** the records of the request's market from D1, in one round trip.
2. **Build** a server on that snapshot. Its `Storage` is still synchronous, so no source had to change.
3. **Answer.** What the page asks its own API for while it is drawn goes to the same server, without the network.
4. If the server asked for a list that wasn't read, **read it and start again**. What a market asks for is remembered as a hint, so that is rare.
5. **Write** everything that changed in one batch, before the answer goes out.

Nothing is kept in the Worker besides the settings and those hints. What the demo makes up is still computed from its seed, so D1 holds only what people changed.

[`StaysUp`](../../libs/server/http/src/lib/stays-up.ts) tells the parts of the server which of the two they are in. Where it is false, nothing waits for later: what follows a change happens before the answer, and jobs that would run between requests don't start.

Which market a site shows can come from a cookie or a header instead of the address, so one deployment can be several sites. [Cloudflare](../cloudflare.md#one-market-for-a-site) says how.

## Consequences

- **Two requests that write the same record at the same time don't know of each other**, and the later one wins. One Node process never had that. A version per record would find it.
- **No live updates.** A Worker can't hold a stream open for a server that is gone, so `/api/events` answers 204 and pages show what changed with the next load. A Durable Object could do it.
- **Nothing happens by itself.** What the Node server does on a clock doesn't run: ending auctions, passing over a winner who doesn't pay, reminders, workflows that wait. A Cron Trigger could ask for it.
- What was only in memory and is needed by a later request had to be kept: half-finished sign-ins, limits on attempts, held seats. The stand-ins of outside systems still forget.
- Every request reads its market's records again. That is fine for a demo and wrong for a market with a lot of data: then the sources need queries of their own.
- A record is at most 2 MB in D1, and an uploaded picture is a record. Pictures belong in R2.
- **It needs the paid plan, for its time.** The free one gives a request 10 ms of CPU. On a laptop a page takes 60 to 130 ms, and a list of listings 28. The size is no problem: 25 MB of the 64 MiB that every plan allows.
- What only Node has, such as `node:sqlite`, can't be imported by anything the Worker uses. So the SQLite storage has a library of its own, `server/storage-file`.

## Sources

- [Cloudflare: Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/)
- [Cloudflare: D1 limits](https://developers.cloudflare.com/d1/platform/limits/)
- [Cloudflare: Worker limits](https://developers.cloudflare.com/workers/platform/limits/)
- [vite-plugin-ngp](https://push-based.github.io/vite-plugin-ngp/)
