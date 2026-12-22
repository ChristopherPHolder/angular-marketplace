// Checks the map and writes docs/map.md and docs/connections.md from it.
import { readFileSync, writeFileSync } from 'node:fs';
import { format, resolveConfig } from 'prettier';
import { accessTo, findProblems, map, planLibraries } from './libraries.mjs';

const libraries = planLibraries();
const problems = findProblems(libraries);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const all = [...libraries.values()];
const count = (test) => all.filter(test).length;
const under = (folder) => count(({ path }) => path.startsWith(`${folder}/`));
const number = (value) => value.toLocaleString('en');
const sum = (list, value) => list.reduce((total, x) => total + value(x), 0);
const title = (name) => name[0].toUpperCase() + name.slice(1);
const chart = (code) => `\`\`\`mermaid\n${code.trim()}\n\`\`\``;
const AUDIENCES = {
  buyer: 'Buyers',
  seller: 'Sellers',
  everyone: 'Everyone',
  staff: 'Staff',
};
const EVERYWHERE = ['user', 'price', 'address', 'media-asset'];
const NOTES = {
  discovery:
    'The landing page is `/`. There is no separate "home": it is the first step of discovery, and its layout comes from the market.',
  search:
    'Every way of searching ends in the same results. `wanted` turns search around: buyers post what they want and sellers answer.',
  listing:
    "`pedigree` shows how a market gets something special. It is an ordinary widget that the horse market's layout uses and the boat market's doesn't.",
  purchase:
    'A market chooses how things are sold: at a fixed price, by offer, at auction or with a deposit. Its layout then places the matching widget.',
  insights:
    'For one seller, about their own listings. `visibility` answers "how often am I seen, and where do I rank?". `search-terms` answers "what did people type?".',
  analytics:
    'For whoever runs a market, about all of it. `widget-performance` shows which widgets and layouts work, which feeds back into the studio.',
  account:
    '`access` is the sign-in page. The signed-in user is held by `core/session`, so that every area can read it.',
  communication:
    '`inbox` is the page that lists past notifications. Delivering them is the job of `core/notifications`.',
  studio:
    'Staff use this to make a new market, change its layouts and theme, and define what it sells. It is lazy-loaded, so buyers never download it.',
};

const domains = sum(map.areas, (area) => area.domains.length);
const pages = count(({ type }) => type === 'feature');
const widgets = count(({ type }) => type === 'widget');
const imports = sum(all, (library) => library.imports.length);

await write(
  'docs/map.md',
  `
# The map

**Status: proposed.** Today only a few placeholder libraries exist. This is the target.

One app that can become any marketplace. The backend sends a configuration that says what is sold, how it looks and which widgets go where. Boats and horses are two such configurations, called **markets**. There is no boat or horse code.

This page is written by \`npm run map\` from [\`tools/map/map.json\`](../tools/map/map.json). Change the data, not the page.

## The main pieces

${chart(`
flowchart TB
  app["<b>App</b><br/>loads the market, knows every area"]
  subgraph areas["${map.areas.length} areas"]
    direction LR
${Object.entries(AUDIENCES)
  .map(
    ([key, label]) =>
      `    ${key}["<b>${label}</b><br/>${map.areas
        .filter(({ audience }) => audience === key)
        .map(({ name }) => name)
        .join('<br/>')}"]`,
  )
  .join('\n')}
    ${Object.keys(AUDIENCES).join(' ~~~ ')}
  end
  entities["<b>Entities</b><br/>listing, order, user, seller and ${map.entities.length - 4} more"]
  core["<b>Core</b><br/>configuration, widgets, notifications and ${map.core.length - 3} more"]
  base["<b>Design system</b> and <b>shared</b><br/>buttons, dialogs, money, dates"]
  app --> areas --> entities --> core --> base
`)}

Arrows are imports. A layer may import any layer below it, never one above. **Areas never import each other**: they meet through entities, and through the widgets, actions and notifications in [the core](core.md). [Connections](connections.md) lists where they meet.

## How big it is

| Piece | For | Domains | Pages | Widgets | Libraries |
| --- | --- | --: | --: | --: | --: |
${map.areas
  .map(
    ({ name, audience, domains: own }) =>
      `| [\`${name}\`](#${name}) | ${AUDIENCES[audience]} | ${own.length} | ${sum(own, (d) => d.pages.length)} | ${sum(own, (d) => d.widgets.length)} | ${under(name)} |`,
  )
  .join('\n')}
| [Entities](connections.md#entities) | | ${map.entities.length} | | | ${under('entities')} |
| [Core](core.md) | | ${map.core.length} | | | ${under('core')} |
| Design system | | | | | ${under('design-system')} |
| Shared | | | | | ${under('shared')} |
| **Total** | | **${domains + map.entities.length + map.core.length}** | **${pages}** | **${widgets}** | **${number(libraries.size)}** |

These libraries import each other ${number(imports)} times, before counting the design system and shared code. [Decision 13](decisions/0013-size.md) explains the target.

| Type | Libraries | Holds |
| --- | --: | --- |
${[
  ['feature', 'A page, opened by a route'],
  ['widget', 'A self-contained piece that a layout can place on any page'],
  ['ui', 'Presentational components'],
  ['data-access', 'State and API calls'],
  ['testing', 'Fakes and sample data for the tests of other libraries'],
  ['shell', "A domain's routes"],
  ['util', 'Types and plain functions'],
]
  .map(
    ([type, holds]) =>
      `| \`${type}\` | ${count((library) => library.type === type)} | ${holds} |`,
  )
  .join('\n')}

## Inside a domain

Folders follow \`libs/<area>/<domain>/<library>\`:

${chart(`
flowchart TB
  subgraph d["libs/listing/reviews"]
    direction TB
    shell["<b>feature-shell</b><br/>routes"] --> pages["<b>feature-all-reviews</b><br/><b>feature-write-a-review</b>"]
    widgets["<b>widget-rating-summary</b><br/><b>widget-review-list</b><br/><b>widget-review-photos</b>"]
    pages --> ui & data
    widgets --> ui & data
    ui["<b>ui</b>"]
    data["<b>data-access</b>"]
    testing["<b>testing</b>"] --> data
  end
  router(["Router"]) -. opens .-> shell
  host(["Widget host"]) -. loads by name .-> widgets
  ui & data --> review["<b>entities/review</b>"]
`)}

${map.areas.map(describeArea).join('\n\n')}
`,
);

const page = 'listing/details';
await write(
  'docs/connections.md',
  `
# Connections

**Status: proposed.** Written by \`npm run map\` from [\`tools/map/map.json\`](../tools/map/map.json).

Areas can't import each other, but they still have to work together. They do so in four ways:

| Way | Used for | Example |
| --- | --- | --- |
| Entity | Sharing what a thing *is* | \`orders\` and \`selling\` both show an \`order\` |
| Widget | Showing another area's piece | The offer button on the listing page |
| Action | Asking another area to do something | Adding to the bag |
| Topic | Saying that something happened | \`order.placed\` |

## A buyer makes an offer

${chart(`
sequenceDiagram
  actor Buyer
  participant Listing as listing/details
  participant Offers as purchase/offers
  participant Notify as core/notifications
  participant Selling as selling/offers-received
  actor Seller
  Buyer->>Listing: opens the listing
  Listing->>Offers: shows the "offer button" widget
  Buyer->>Offers: offers 9,000 euros
  Offers->>Notify: offer.received
  Notify->>Selling: the new offer appears
  Notify-->>Seller: bell and email
  Seller->>Selling: accepts
  Selling->>Notify: offer.accepted
  Notify->>Offers: the offer updates
  Notify-->>Buyer: "Accepted. Pay now"
`)}

## From payment to a return

${chart(`
sequenceDiagram
  participant Checkout as purchase/checkout
  participant Sales as selling/sales
  participant Shipping as selling/shipping
  participant Delivery as orders/delivery
  participant Returns as orders/returns
  participant Received as selling/returns-received
  participant Refunds as orders/refunds
  Checkout->>Sales: order.placed
  Note over Checkout,Sales: orders/history and account/loyalty listen too
  Shipping->>Delivery: order.shipped
  Returns->>Received: return.requested
  Received->>Refunds: refund.sent
`)}

Every arrow is a topic that goes through \`core/notifications\`.

## A seller wants to be seen more

${chart(`
flowchart LR
  search["search/results<br/>counts who was shown, and where"] --> tracking["core/tracking"]
  tracking --> backend[("Backend")]
  backend --> visibility["<b>insights/visibility</b><br/>impressions and search position"]
  backend --> staff["<b>analytics/search-quality</b><br/>the same, for the whole market"]
  visibility -->|"boost.start"| boosts["advertising/boosts"]
  visibility -->|"widget"| inventory["selling/inventory<br/>position next to each listing"]
  staff -->|"widget"| tuning["studio/search-tuning"]
  boosts -->|"sponsored listings"| search
  tuning -->|"ranking"| search
`)}

## The busiest page

\`${page}\` shows widgets from ${new Set(map.links.filter((l) => l.via === 'widget' && l.to === page).map((l) => l.from.split('/')[0])).size} other areas and can start actions in more, without importing any of them.

${chart(`
flowchart LR
  shown["<b>Widgets it shows</b><br/>${map.links
    .filter((link) => link.via === 'widget' && link.to === page)
    .map((link) => `${link.name}, from ${link.from}`)
    .join('<br/>')}"]
  started["<b>Actions it starts</b><br/>${map.links
    .filter((link) => link.via === 'action' && link.from === page)
    .map((link) => `${link.name}, in ${link.to}`)
    .join('<br/>')}"]
  shown --> page["<b>${page}</b>"] --> started
`)}

## Entities

An entity is a thing that several areas talk about. It holds the type, the API calls, a card or label to show it, and sample data for tests.

${chart(`
flowchart LR
${map.entities
  .flatMap(({ name, uses }) =>
    uses
      .filter((used) => !EVERYWHERE.includes(used))
      .map((used) => `  ${name} --> ${used}`),
  )
  .join('\n')}
`)}

The chart leaves out ${EVERYWHERE.map((name) => `\`${name}\``).join(', ')}, which many others use, and entities with no other links.

| Entity | Used by |
| --- | --- |
${map.entities
  .map(({ name }) => {
    const users = map.areas.filter((area) =>
      area.domains.some((domain) => domain.entities.includes(name)),
    );
    return `| \`${name}\` | ${users.map((area) => area.name).join(', ')} |`;
  })
  .join('\n')}

## What a change reaches

How many of the ${number(libraries.size)} libraries depend on these, directly or through others. The app depends on all of them, so it isn't counted. This is what \`nx affected\` would rebuild and retest.

| Library | Depended on by |
| --- | --: |
${[
  'core/api/data-access',
  'core/session/data-access',
  'entities/listing/ui',
  'core/reporting/ui',
  'entities/order/data-access',
  'purchase/bag/data-access',
  'listing/reviews/ui',
  'listing/reviews/widget-rating-summary',
]
  .map((path) => `| \`${path}\` | ${number(countDependants(path))} |`)
  .join('\n')}

## Every planned connection

${[
  ['Widgets', 'widget', 'Owned by', 'Shown in'],
  ['Actions', 'action', 'Started in', 'Handled by'],
  ['Topics', 'topic', 'Pushed by', 'Listened to by'],
]
  .map(
    ([heading, via, from, to]) => `### ${heading}

| ${title(via)} | ${from} | ${to} |
| --- | --- | --- |
${map.links
  .filter((link) => link.via === via)
  .map((link) => `| ${link.name} | \`${link.from}\` | \`${link.to}\` |`)
  .join('\n')}`,
  )
  .join('\n\n')}

These are examples to build against, not a limit. Layouts can place any widget anywhere.
`,
);

const GROUPS = {
  market: 'Decides what this market is',
  page: 'Builds the page',
  live: 'Keeps people informed',
  base: 'Everything relies on',
};
await writeSection(
  'docs/core.md',
  `

${chart(`
flowchart TB
${Object.entries(GROUPS)
  .map(
    ([group, label]) =>
      `  ${group}["<b>${label}</b><br/>${map.core
        .filter((mechanism) => mechanism.group === group)
        .map(({ name }) => name)
        .join(', ')}"]`,
  )
  .join('\n')}
  market --> page & live --> base
`)}

| Mechanism | What it does |
| --- | --- |
${map.core.map(({ name, purpose }) => `| \`${name}\` | ${purpose} |`).join('\n')}
`,
);

const opens = (area, access) =>
  area.domains
    .filter((domain) => accessTo(area, domain) === access)
    .map(({ name, signedInPages }) =>
      signedInPages && access === 'anyone'
        ? `${name} (except ${signedInPages.join(', ')})`
        : name,
    )
    .join(', ');
await writeSection(
  'docs/access.md',
  `
| Area | Anyone | Signed in | With permission |
| --- | --- | --- | --- |
${map.areas
  .map(
    (area) =>
      `| \`${area.name}\` | ${['anyone', 'signed-in', 'permission'].map((access) => opens(area, access)).join(' | ')} |`,
  )
  .join('\n')}
`,
);

console.log(
  `${number(libraries.size)} libraries, ${number(imports)} imports, no problems.`,
);

function describeArea({ name, purpose, domains: own }) {
  const lines = own.flatMap((domain) => {
    const id = `${name}_${domain.name}`;
    let last = id;
    const result = [`  ${name} --- ${id}["<b>${domain.name}</b>"]`];
    for (const kind of ['pages', 'widgets']) {
      if (!domain[kind].length) continue;
      const next = `${id}_${kind}`;
      result.push(
        `  ${last} --- ${next}["${domain[kind].join('<br/>')}"]:::${kind}`,
      );
      last = next;
    }
    return result;
  });
  return `## ${title(name)}

${purpose}.${NOTES[name] ? ` ${NOTES[name]}` : ''}

${chart(`
flowchart LR
  ${name}(["<b>${name}</b>"])
${lines.join('\n')}
  classDef pages stroke-width:2px
  classDef widgets stroke-dasharray:4 3
`)}

Solid boxes are pages, dashed ones are widgets.`;
}

function countDependants(path) {
  if (!libraries.has(path)) throw new Error(`No library ${path}`);
  const reached = new Set([path]);
  let size;
  do {
    size = reached.size;
    for (const library of all) {
      if (library.imports.some((target) => reached.has(target))) {
        reached.add(library.path);
      }
    }
  } while (reached.size > size);
  return reached.size - 1;
}

async function write(file, text) {
  const options = await resolveConfig(file, { editorconfig: true });
  writeFileSync(file, await format(text, { ...options, filepath: file }));
}

/** Replaces the part of a handwritten page between the two map comments. */
async function writeSection(file, text) {
  const page = readFileSync(file, 'utf8');
  const [before] = page.split('<!-- map -->');
  const [, after] = page.split('<!-- /map -->');
  await write(file, `${before}<!-- map -->\n${text}\n<!-- /map -->${after}`);
}
