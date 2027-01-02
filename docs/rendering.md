# Rendering

How a page gets to somebody, what each way gains and costs, and how to measure it. [Decision 35](decisions/0035-pages-in-parts-when-asked.md) says why it is like this.

## What can be chosen

A market says it with `rendering`:

| Setting     | Without it | What it does                                                                                                          |
| ----------- | ---------- | --------------------------------------------------------------------------------------------------------------------- |
| `server`    | `true`     | The server draws the page. `false` sends an empty one that the browser draws                                          |
| `streaming` | `false`    | The page is sent in parts: what stands around its widgets at once, and each widget when its data is there             |
| `cache`     | `false`    | Listing cards are kept as they were drawn, and written into the next page that shows the same ones. Needs `streaming` |
| `ahead`     | `"data"`   | What is loaded for the links on screen: code and data, only `"code"`, or `"nothing"`                                  |
| `mayBeOld`  | not kept   | Minutes that Cloudflare may hand out a page it has kept. Only for people who aren't signed in                         |

`mayBeOld` does nothing on a server of your own. [On Cloudflare](cloudflare.md#pages-that-are-kept) says what it keeps.

The first three can be set for a whole server too, with [`RENDERING`](adopting.md#how-pages-are-sent). That is also the most a market gets: `RENDERING=browser` turns drawing on the server off for all of them, whatever they say.

## When to change it

- **Stay with whole pages** while everything a page asks for is quick, as in the demos. Parts gain nothing there, and cost a phone time.
- **Turn on `streaming`** where one system is slow and the page has to wait for it, such as reviews from somebody else. Caches in between can't keep such a page: it is `no-store`.
- **Turn on `cache`** only after measuring it with your own cards. In the demos it changes little.
- **Turn `server` off** only for a market nobody has to find. A search engine and the preview of a shared link see no title and no picture, a page that doesn't exist answers 200 instead of 404, and nothing shows before the scripts ran.
- **Set `mayBeOld`** where nothing is urgent, such as a market of ads without auctions. Leave it out where a price or a bid of an hour ago would mislead somebody.
- **Set `ahead` to `"code"`** when searches are expensive: `"data"` asks for one with every link to a category that comes on screen. Someone who saves data gets none of it either way.

## On the server

Milliseconds and pages a second of the built server on a laptop, on December 27, 2026. "Before" is the commit before all of this.

| Page                    | First byte: before | Whole | Parts | Parts and cache | Pages a second: before | Whole | Parts | Parts and cache |
| ----------------------- | -----------------: | ----: | ----: | --------------: | ---------------------: | ----: | ----: | --------------: |
| Solestead               |                150 |    60 |    69 |              67 |                    8.0 |  18.0 |  14.6 |            14.2 |
| A listing in Solestead  |                 72 |    52 |    62 |              61 |                   16.6 |  23.4 |  17.0 |            17.4 |
| A category in Solestead |                 76 |    40 |    41 |              37 |                   15.4 |  30.4 |  26.6 |            31.4 |
| Farwharf                |                116 |    68 |    68 |              68 |                   10.0 |  16.0 |  13.4 |            13.6 |
| A listing in Farwharf   |                 46 |    39 |    35 |              35 |                   24.0 |  29.0 |  25.2 |            25.4 |

**What whole pages gained comes from one correction**, found while measuring: a search computed the values it filters by again for every filter. It has nothing to do with streaming.

With reviews and collections that take half a second, parts do what they are for:

| Page                   | First byte: whole | Parts | All of it: whole | Parts |
| ---------------------- | ----------------: | ----: | ---------------: | ----: |
| Solestead              |               537 |    75 |              540 |   543 |
| A listing in Solestead |               539 |    61 |              541 |   546 |
| A listing in Farwharf  |               536 |    45 |              538 |   539 |

## In the browser

Without a slow system, the largest picture of Solestead came after 1.7 seconds on a slow phone with whole pages and after 2.4 with parts. Farwharf took 1.7 both ways. That is why no market gets parts without asking.

### Coming to life

What the server drew comes to life in pieces: each widget by itself, and long lists card by card, so the page can answer a tap in between. RxAngular's `*rxHydrate` in [`WidgetHost`](../libs/core/widgets/ui/src/lib/widget-host/widget-host.ts) does the first, `rxFor` the second.

It comes from [a pull request](https://github.com/rx-angular/rx-angular/pull/1999) that isn't released, so [`patches/`](../patches) adds it to the package after `npm install`. To change a patch, run `npx patch-package @rx-angular/template --exclude '^$'`: without the option it leaves out the new entry in `package.json`. Once a release has it, delete the patches and the `postinstall` script. The patch has one correction on top: a `@defer` block that comes to life later keeps its lists too.

Milliseconds a slow phone is blocked while a page comes to life, the middle of five runs on December 28, 2026:

| Page                    | At once | In pieces |
| ----------------------- | ------: | --------: |
| Solestead               |     149 |        24 |
| Farwharf                |     122 |        18 |
| A listing in Solestead  |     156 |        49 |
| The results in Farwharf |      98 |         9 |

### Nothing moves

A page that is there stays where it is. [Layout shift](https://web.dev/articles/cls) counts what doesn't, from 0; Google calls up to 0.1 good. These rules keep it at 0, so follow them in a new widget:

- **Say how large it will be.** `ds-loading-state` takes `like`, `count` and `size`. Give it as many as will come.
- **Mark what only the browser knows.** What somebody looked at comes in between the rest. A widget with `data-remembered` on its element holds back itself and what is below it until that is there, and only for people the browser remembers something of. See [`FrameLayout`](../libs/core/layout/ui/src/lib/frame-layout/frame-layout.ts).
- **Use `core-field` for attributes.** The server draws the real field and tells the browser which ones to load before the page comes to life.
- **Letters that come late are for the next page** (`font-display: optional`). A theme's own fonts are asked for with the page.

A page the browser draws itself (`server: false`) shows once everything it asked for is there, after 3 seconds at most.

### The code of a page

A page is made of many small files, and each step used to ask for the next one: routes, then the frame, then its widgets, then the page, then the widgets of that. On a slow line every step costs half a second, and links only work after the last. So as soon as the app runs, it asks for everything it can name:

- **What the server drew.** The page says which widgets and layouts it was drawn with, and [`LazyWidgetRegistry`](../libs/core/widgets/data-access/src/lib/registry/lazy-widget-registry.ts) and [`LazyLayoutRegistry`](../libs/core/layout/data-access/src/lib/registry/lazy-layout-registry.ts) begin with those.
- **The page at this address, and the one most links lead to.** [`pageAtOnce`](../libs/shell/areas/src/lib/next-pages/provide-next-pages.ts) on the route of a market loads them next to the router.

It starts with the app, not in the head of the page. There, it would share the line with the largest picture, which came after 4.5 seconds instead of 2.9 in Solestead. Only one next page comes along: with five, links work 0.4 seconds later.

Milliseconds on a phone with a slow line, the middle of two runs on January 1, 2027:

|                                           | Solestead: before |   Now | Farwharf: before |   Now |
| ----------------------------------------- | ----------------: | ----: | ---------------: | ----: |
| Links work, after opening the page        |            10,058 | 8,556 |           10,107 | 8,925 |
| A listing clicked then, until its heading |             3,228 |   839 |            3,504 | 1,050 |
| A listing clicked a second later          |             2,339 |   178 |            3,041 |   181 |
| A listing clicked once the page is quiet  |               169 |   160 |              183 |   175 |

Before links work, a click loads the next page from the server. A category opened at once in Farwharf takes as long after the click as before, but the click counts 1.2 seconds earlier.

### Links

Two things load pages before somebody opens them:

- [`NextPages`](../libs/shell/areas/src/lib/next-pages/next-pages.ts) loads the code of the few kinds of pages most links lead to, once the page is quiet, and code and data of a link somebody points at.
- [`speculativeLink`](https://www.npmjs.com/package/@rx-angular/speculative-link) loads code and data of the links on screen. A link has to say so:

```html
<a [coreMarketLink]="path()" #to="coreMarketLink" [speculativeLink]="to.ahead()"></a>
```

Use it for what people come to click: cards, pictures, categories. Not for footers or menus with everything. It knows the route and the id but not what follows a `?`, and it doesn't ask guards, so a route that isn't for everybody has `data: { preload: false }`.

On a phone with a slow line, in milliseconds. Each number is the middle of three runs:

| Click                                              | Before | With `speculativeLink` |
| -------------------------------------------------- | -----: | ---------------------: |
| **Once the page is quiet**, until the largest part |        |                        |
| A category in Solestead                            |    790 |                    395 |
| A category in Farwharf                             |    670 |                    765 |
| **As soon as the app runs**, until the heading     |        |                        |
| A category in Solestead                            |  2,805 |                    545 |
| A category in Farwharf                             |  2,550 |                    690 |
| A listing in Solestead                             |  2,145 |                  1,970 |
| A listing in Farwharf                              |  3,005 |                  3,580 |

It helps most with an early click on a category. What it loads shares the line with everything else, and that costs in two places: a listing opened early in Farwharf waits for the categories beside it, and so does a category somebody scrolls to and clicks in the same instant. Once a page is quiet, a listing, the bag and the start page open as fast as before: `NextPages` had them ready already.

### Long lists

An arrangement draws its items with [`rxFor`](https://www.npmjs.com/package/@rx-angular/template). The first ones come at once, on the server as in the browser. What "Show more" adds is drawn card by card, so the page still answers while it grows: on a slow phone the longest task went from 51–78 ms to under 50, and the last card comes 25–100 ms later.

## Measuring

```sh
npx nx build marketplace
npm run audit:server                                      # each way, side by side
npm run audit:server -- /solestead --slow=/reviews=500    # as if reviews were slow
npm run audit                                             # in the browser, with Lighthouse
RENDERING=server,streaming npm run audit
```

[`audit:server`](../tools/audit/server.mjs) asks each way in turn, because a computer is never equally fast for long. Differences under 5% are noise. `--origin=before=http://localhost:4000` compares with a server that already runs, such as an older build.
