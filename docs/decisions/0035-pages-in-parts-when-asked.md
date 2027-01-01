# 35. Pages are sent whole, and in parts where a market asks

Status: accepted.

## Context

[Every page is drawn on the server](0005-server-rendering.md), and nothing was sent before all of it was there. So the slowest system a page asks decides when anybody sees something.

[ngstream](https://github.com/push-based/ngstream) can send an Angular page in parts, out of order, and keep parts for the next visitor. [RxAngular](https://github.com/rx-angular/rx-angular) can load what is behind a link before the click, and draw long lists in pieces. We tried all of them and measured each, on the server and on a slow phone. [Rendering](../rendering.md) has the numbers.

## Decision

- **Whole pages stay the default.** With quick sources parts gain nothing, and the largest picture of one market came 0.7 seconds later on a phone.
- **Parts, the cache and drawing on the server at all are settings**, of a market and of a server. The server's is the limit: whoever runs it can turn something off for everybody.
- **Links on screen load their page**, beside what `NextPages` did already. Replacing it made opening a listing slower, from 0.2 to 9 seconds: links that weren't marked or not on screen had nothing prepared.
- **The app asks for all it can name as soon as it runs**: what the server drew the page with, what opens, and the page most links lead to. Each used to wait for the one before. [Rendering](../rendering.md#the-code-of-a-page) says what that gains.
- **Lists grow card by card** with `rxFor`, and are drawn at once otherwise.
- **A page comes to life in pieces**, widget by widget and card by card, with [a pull request of RxAngular](https://github.com/rx-angular/rx-angular/pull/1999) that we add as a patch. On a slow phone it blocks for 9 to 49 milliseconds instead of 98 to 156.
- **Nothing on a page moves by itself.** What isn't known yet keeps its place, and where the place can't be known, it is held back until it is.

## What we left out

- **Fragments**, pages the server draws for a click inside the app. We tried them for listings, fetched ahead by the links on screen. On a slow phone six of eight clicks got slower or stayed the same, and the page moved (layout shift 0.2 to 0.6). A listing in Farwharf took 1.7 seconds on a quiet page instead of 0.2. The router has to load the routes before it can ask for a page, and that takes most of the time an early click waits. It also adds 13 kB to the first download.
- **`rxVirtualView`**, which takes what is off screen out of the page. Finding text in the page, screen readers and coming back to the same place all need it there.
- **Drawing the page after a click in pieces.** Clicks block for next to nothing, and the transitions between pages need the new one complete.
- **Parts on Cloudflare.** A Worker answers after everything is written ([decision 34](0034-a-server-for-every-request.md)), so there are none to send.

## Consequences

- `withStreaming()` relies on parts of `@angular/ssr` that aren't public, and so does [`rendering.ts`](../../apps/marketplace/src/server/rendering.ts). An update of Angular can break both. `ssr-tests` notice.
- ngstream comes from [pkg.pr.new](https://pkg.pr.new), by commit, until it is on npm.
- The versions of `@rx-angular/cdk` and `@rx-angular/template` are fixed while there are [`patches/`](../../patches) for them. `npm install` fails when a patch doesn't fit.
- The browser waits up to a tenth of a second for the letters of a theme before it draws anything. On a slow phone the first drawing comes that much later, and the largest picture 30 to 60 milliseconds.
- Somebody who was here before sees what is about them, and what is below it, only once the scripts have run. Before, they saw the page for everybody first, and then it jumped.
- A page in parts is `no-store`, so a cache in front of the server doesn't help it.
- A phone downloads 24 to 29 kB more scripts for a page, 3 to 5%.
- Each link to a category that comes on screen asks for a search. `ahead: "code"` stops that.
- What is loaded ahead shares the line with what somebody asks for. So only one page is loaded before this one works, and the others wait until it is quiet.

## Sources

- [ngstream](https://github.com/push-based/ngstream)
- [RxAngular: speculative link](https://www.npmjs.com/package/@rx-angular/speculative-link)
- [RxAngular: rxFor](https://www.rx-angular.io/docs/template/rx-for-directive)
- [Angular: server rendering](https://angular.dev/guide/ssr)
