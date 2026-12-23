// Checks the map and writes docs/map.md and docs/connections.md from it.
import { readFileSync, writeFileSync } from 'node:fs';
import { format, resolveConfig } from 'prettier';
import {
  accessTo,
  designsOf,
  families,
  findProblems,
  isAlwaysOn,
  map,
  packageOf,
  planLibraries,
  wholeMap,
} from './libraries.mjs';

const libraries = planLibraries();
const problems = findProblems(libraries);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const all = [...libraries.values()];
const count = (test) => all.filter(test).length;
const under = (folder) => count(({ path }) => path.startsWith(`${folder}/`));
/** In how many projects of Nx these parts are. */
const projectsOf = (parts) =>
  new Set(parts.map(({ path }) => packageOf(path))).size;
const projectsUnder = (folder) =>
  projectsOf(all.filter(({ path }) => path.startsWith(`${folder}/`)));
const number = (value) => value.toLocaleString('en');
const sum = (list, value) => list.reduce((total, x) => total + value(x), 0);
const title = (name) => name[0].toUpperCase() + name.slice(1);
const chart = (code) => `\`\`\`mermaid\n${code.trim()}\n\`\`\``;
const ACTIVITIES = {
  buying: 'Buying',
  selling: 'Selling',
  everyone: 'For everyone',
  market: 'Running a market',
  company: 'Running the company',
  platform: 'Running the platform',
};
const EVERYWHERE = ['user', 'price', 'address', 'media-asset'];
const NOTES = {
  discovery:
    'The landing page is `/`. There is no separate "home": it is the first step of discovery, and its layout comes from the market.',
  search:
    'Every way of searching ends in the same results. `wanted` turns search around: buyers post what they want and sellers answer.',
  listing:
    'The frame around whatever is sold. What only some products need, such as a floor plan or a size table, comes from `product`.',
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
  platform:
    'For the company that runs the white label, above its clients. Everything else in the app belongs to one client.',
  studio:
    'A client uses this to make a new market, change its layouts and theme, and define what it sells. It is lazy-loaded, so buyers never download it.',
};

// Too long for a chart; docs/components.md lists them.
const isLarge = ({ name }) => name === 'blocks';
const componentsIn = (list) => sum(list, ({ components }) => components.length);
const componentsUnder = (folder) =>
  componentsIn(all.filter(({ path }) => path.startsWith(`${folder}/`)));
const domains = sum(map.areas, (area) => area.domains.length);
const pages = sum(map.areas, (area) =>
  sum(area.domains, (domain) => domain.pages.length),
);
const widgets = count(({ type }) => type === 'widget');
const imports = sum(all, (library) => library.imports.length);

await write(
  'docs/map.md',
  `
# The map

This is the plan the libraries are generated from. An area is one library with many [parts](architecture.md#libraries-and-their-parts), and the plan describes every part. One whose folder is missing in \`libs\` isn't built yet. What we thought of but don't build for now is in [Later](later.md).

One app that can become any marketplace and sell anything: sneakers, homes, concert tickets, groceries, tractors, or all of them at once. The backend sends a configuration that says what is sold, how it looks, which features exist and where the data comes from. Such a configuration is called a **market**.

This page is written by \`npm run map\` from [\`tools/map/map.json\`](../tools/map/map.json). Change the data, not the page.

## The main pieces

${chart(`
flowchart TB
  app["<b>App</b><br/>loads the market, knows every area"]
  subgraph areas["${map.areas.length} areas"]
    direction LR
${Object.entries(ACTIVITIES)
  .map(
    ([key, label]) =>
      `    ${key}["<b>${label}</b><br/>${map.areas
        .filter(({ group }) => group === key)
        .map(({ name }) => name)
        .join('<br/>')}"]`,
  )
  .join('\n')}
    ${Object.keys(ACTIVITIES).join(' ~~~ ')}
  end
  entities["<b>Entities</b><br/>listing, order, user, seller and ${map.entities.length - 4} more"]
  core["<b>Core</b><br/>configuration, widgets, notifications and ${map.core.length - 3} more"]
  base["<b>Design system</b> and <b>toolkit</b><br/>buttons, dialogs, money, dates"]
  sources["<b>Sources</b>, on the server<br/>${map.sources.length} outside systems"]
  app --> areas --> entities --> core --> base
  app --> sources --> entities
`)}

Arrows are imports. A layer may import any layer below it, never one above. **Areas never import each other**: they meet through entities, and through the widgets, actions and notifications in [the core](core.md). [Connections](connections.md) lists where they meet.

The groups only sort the areas by activity. They aren't kinds of user: the same person can buy and sell.

## How big it is

| Piece | Part of | Domains | Pages | Widgets | Libraries | Parts | Components |
| --- | --- | --: | --: | --: | --: | --: | --: |
${map.areas
  .map(
    ({ name, group, domains: own }) =>
      `| [\`${name}\`](#${name}) | ${ACTIVITIES[group]} | ${own.length} | ${sum(own, (d) => d.pages.length)} | ${sum(own, (d) => d.widgets.length)} | ${projectsUnder(name)} | ${under(name)} | ${number(componentsUnder(name))} |`,
  )
  .join('\n')}
| [Entities](connections.md#entities) | | ${map.entities.length} | | | ${projectsUnder('entities')} | ${under('entities')} | ${componentsUnder('entities')} |
| [Sources](white-label.md#sources-where-the-data-comes-from) | | ${map.sources.length} | | | ${projectsUnder('sources')} | ${under('sources')} | |
| [Core](core.md) | | ${map.core.length} | | | ${projectsUnder('core')} | ${under('core')} | ${componentsUnder('core')} |
| [Fields](components.md#fields) | | ${map.fields.types.length} | | | ${projectsUnder('fields')} | ${under('fields')} | ${componentsUnder('fields')} |
| [Layouts](layouts.md) | | ${map.layouts.length} | | | ${projectsUnder('layouts')} | ${under('layouts')} | ${componentsUnder('layouts')} |
| [Interactions](layouts.md#interactions) | | | | | ${projectsUnder('interactions')} | ${under('interactions')} | |
| Design system | | | | | ${projectsUnder('design-system')} | ${under('design-system')} | ${componentsUnder('design-system')} |
| Toolkit | | | | | ${projectsUnder('toolkit')} | ${under('toolkit')} | |
| Shell | | | | | ${projectsUnder('shell')} | ${under('shell')} | ${componentsUnder('shell')} |
| Server | | | | | ${projectsUnder('server')} | ${under('server')} | |
| **Total** | | **${domains + map.entities.length + map.sources.length + map.core.length + map.fields.types.length + map.layouts.length}** | **${pages}** | **${widgets}** | **${projectsOf(all)}** | **${number(libraries.size)}** | **${number(componentsIn(all))}** |

The parts import each other ${number(imports)} times, before counting the design system and toolkit. [Decision 28](decisions/0028-one-library-per-area.md) explains what is one library, and [Components](components.md) how the last column is counted.

| Type | Parts | Holds |
| --- | --: | --- |
${[
  ['feature', 'A page opened by a route, or a few that always change together'],
  ['widget', 'A self-contained piece that a layout can place on any page'],
  ['ui', 'Presentational components'],
  ['data-access', 'State and API calls'],
  ['testing', 'Fakes and sample data for the tests of other parts'],
  ['shell', "A domain's routes, and how the app gives them an address"],
  ['registration', 'The names of what an area has, and where to load it'],
  ['util', 'Types and plain functions'],
  [
    'server',
    'Runs on the server only: its own parts, what an area does there, and the sources',
  ],
  ['contract', 'What the app needs from a source, as an interface'],
]
  .map(
    ([type, holds]) =>
      `| \`${type}\` | ${count((library) => library.type === type)} | ${holds} |`,
  )
  .join('\n')}

## Inside a domain

Folders follow \`libs/<area>/<domain>/<part>\`:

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

const isLater = (path) => {
  const [area, domain] = path.split('/');
  const found = wholeMap.areas.find(({ name }) => name === area);
  return Boolean(
    found?.later || found?.domains.find(({ name }) => name === domain)?.later,
  );
};
const later = wholeMap.areas
  .map((area) => ({
    ...area,
    all: Boolean(area.later),
    domains: area.domains.filter((domain) => area.later || domain.later),
  }))
  .filter(({ domains: list }) => list.length);
const smaller = wholeMap.areas.flatMap((area) =>
  area.domains
    .filter(({ laterPages, laterWidgets }) => laterPages || laterWidgets)
    .map((domain) => ({ path: `${area.name}/${domain.name}`, ...domain })),
);
const laterLinks = wholeMap.links.filter(
  ({ from, to }) => isLater(from) || isLater(to),
);
const LINK_KINDS = {
  widget: ({ name, from, to }) => `\`${to}\` shows "${name}" from \`${from}\``,
  action: ({ name, from, to }) => `\`${from}\` starts \`${name}\` in \`${to}\``,
  topic: ({ name, from, to }) =>
    `\`${from}\` tells \`${to}\` about \`${name}\``,
};
const waitingEntities = new Set(
  wholeMap.entities.filter(({ later }) => later).map(({ name }) => name),
);
const describeLater = (area) => {
  const links = laterLinks.filter(({ from, to }) =>
    [from, to].some(
      (path) => path.startsWith(`${area.name}/`) && isLater(path),
    ),
  );
  const entities = [
    ...new Set(area.domains.flatMap(({ entities: list }) => list)),
  ];
  const isWaiting = (name) => waitingEntities.has(name);
  const listed = (names) => names.map((name) => `\`${name}\``).join(', ');
  const needs = [
    [
      entities.filter((name) => !isWaiting(name)),
      "Works with entities that don't wait",
    ],
    [entities.filter(isWaiting), 'Needs entities that wait too'],
  ]
    .filter(([names]) => names.length)
    .map(([names, what]) => `${what}: ${listed(names)}.`);
  return `## ${title(area.name)}

${area.purpose}. ${area.all ? 'The whole area is left out.' : `${area.domains.length} of its ${wholeMap.areas.find(({ name }) => name === area.name).domains.length} domains are left out, the others exist.`}

| Domain | Pages | Widgets | Needs first |
| --- | --- | --- | --- |
${area.domains
  .map(
    (domain) =>
      `| \`${domain.name}\` | ${domain.pages.join(', ')} | ${domain.widgets.join(', ')} | ${domain.uses.map((name) => `\`${name}\``).join(', ')} |`,
  )
  .join('\n')}
${needs.length ? `\n${needs.join('\n\n')}\n` : ''}${links.length ? `\nConnections that wait for it:\n\n${links.map((link) => `- ${LINK_KINDS[link.via](link)}`).join('\n')}\n` : ''}`;
};
await writeSection(
  'docs/later.md',
  `
${
  later.length
    ? `| Area | Domains | Pages | Widgets |
| --- | --: | --: | --: |
${later
  .map(
    ({ name, domains: list }) =>
      `| [\`${name}\`](#${name}) | ${list.length} | ${sum(list, (one) => one.pages.length)} | ${sum(list, (one) => one.widgets.length)} |`,
  )
  .join('\n')}`
    : 'No area or domain waits at the moment.'
}

${later.map(describeLater).join('\n\n')}
${smaller.length ? `\n## Parts of domains that exist\n\n${smaller.map(({ path, laterPages = [], laterWidgets = [] }) => `- \`${path}\`: ${[...laterPages.map((one) => `the page "${one}"`), ...laterWidgets.map((one) => `the widget "${one}"`)].join(', ')}`).join('\n')}\n` : ''}
`,
);

const page = 'listing/details';
await write(
  'docs/connections.md',
  `
# Connections

Written by \`npm run map\` from [\`tools/map/map.json\`](../tools/map/map.json).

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

An entity is a thing that several areas talk about. It holds the type, the contract for whoever supplies it, the API calls, a card or label to show it, and sample data for tests.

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

How many of the ${number(libraries.size)} parts depend on these, directly or through others. The app depends on all of them, so it isn't counted. \`nx affected\` goes by whole libraries, so it tests more than that.

| Library | Depended on by |
| --- | --: |
${[
  'core/api/data-access',
  'core/session/data-access',
  'entities/listing/ui',
  'core/reporting/ui',
  'entities/order/data-access',
  'purchase/bag/data-access',
  'listing/reviews/data-access',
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

const CORE_GROUPS = {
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
${Object.entries(CORE_GROUPS)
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

const opens = (area, access) => {
  if (isLarge(area)) {
    if (access !== 'anyone') return '';
    return 'all';
  }
  return area.domains
    .filter((domain) => accessTo(area, domain) === access)
    .map(({ name, signedInPages }) =>
      signedInPages && access === 'anyone'
        ? `${name} (except ${signedInPages.join(', ')})`
        : name,
    )
    .join(', ');
};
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

const switchable = (area) =>
  area.domains.filter((domain) => !isAlwaysOn(area, domain));
await writeSection(
  'docs/white-label.md',
  `
${sum(map.areas, (area) => switchable(area).length)} of the ${domains} domains can be switched off:

| Area | Always on | Can be switched off |
| --- | --- | --- |
${map.areas
  .map((area) => {
    const optional = switchable(area);
    const names = optional.map(({ name, uses }) =>
      uses.some((used) => optional.some((other) => other.name === used))
        ? `${name} (needs ${uses.filter((used) => optional.some((other) => other.name === used)).join(', ')})`
        : name,
    );
    const fixed = area.domains.filter((domain) => isAlwaysOn(area, domain));
    return `| \`${area.name}\` | ${optional.length ? fixed.map(({ name }) => name).join(', ') : 'all'} | ${isLarge(area) ? `each of the ${names.length}` : names.join(', ')} |`;
  })
  .join('\n')}
`,
);
await writeSection(
  'docs/white-label.md',
  `
| Source | Stands for | Provides |
| --- | --- | --- |
${map.sources
  .map(
    ({ name, like, provides }) =>
      `| \`${name}\` | ${like} | ${name === 'demo' ? 'everything' : provides.map((path) => path.split('/')[1]).join(', ')} |`,
  )
  .join('\n')}
`,
  'sources',
);

const blocks = map.areas.find(({ name }) => name === 'blocks');
const ofType = (type) => all.filter((library) => library.type === type);
const designed = map.areas.flatMap((area) =>
  area.domains.flatMap(({ name, designs = {} }) =>
    Object.entries(designs).map(([widget, list]) => ({
      area: area.name,
      domain: name,
      widget,
      list,
    })),
  ),
);
const inFamilies = [...families.widgets.values()];
const widgetDesigns = componentsIn(ofType('widget'));
const withChoice = sum(
  map.areas.flatMap((area) =>
    area.domains.flatMap((domain) =>
      domain.widgets.map((widget) => designsOf(area, domain, widget)),
    ),
  ),
  (designs) => (designs.length ? 1 : 0),
);
const uiIn = (folder) =>
  componentsIn(
    all.filter(
      ({ path, type }) => type === 'ui' && path.startsWith(`${folder}/`),
    ),
  );
const areaUi = sum(map.areas, ({ name }) => uiIn(name));
const designTable = (list) => `| Widget | From | Designs |
| --- | --- | --- |
${list
  .map(
    ({ area, domain, widget, list: names }) =>
      `| ${widget} | \`${area}/${domain}\` | ${names.join(', ')} |`,
  )
  .join('\n')}`;
await writeSection(
  'docs/components.md',
  `
| Where | Components | How it is counted |
| --- | --: | --- |
| Pages | ${number(componentsIn(ofType('feature')))} | ${pages} pages, ${(componentsIn(ofType('feature')) / pages).toFixed(1)} parts each on average, depending on whether it is a list, a form or a detail page |
| Widget designs | ${number(widgetDesigns)} | ${withChoice} of the ${widgets} widgets have several designs to choose from, the others have one |
| Shared parts of domains | ${number(areaUi)} | What several pages and widgets of a domain show, where there is any |
| Fields | ${uiIn('fields')} | ${map.fields.types.length} types, shown in ${map.fields.surfaces.length} places |
| Layouts | ${uiIn('layouts')} | ${under('layouts')} frames, page templates and arrangements, each with a loading state |
| Entities | ${uiIn('entities')} | ${map.entityViews.length} views each, and more where a page shows them |
| Design system | ${uiIn('design-system')} | ${map.designSystem.length} components with 2 inner parts each |
| Core | ${uiIn('core')} | ${map.core.find(({ name }) => name === 'charts').components.length} chart parts, ${map.core.find(({ name }) => name === 'documents').components.length} printed documents and others |
| **Total** | **${number(componentsIn(all))}** | |
`,
);
await writeSection(
  'docs/components.md',
  `
${designTable(designed.filter(({ area }) => area !== 'blocks'))}

## Families of designs

Most widgets belong to one of ${families.designs.size} families, by what they show. The parts they have in common, such as a scale or a timeline, exist once. A few families have two designs on the pages visitors see. Everything else has one, which adapts to the room it gets. \`tools/map/widget-families.txt\` says which widget belongs where.

| Family | What it is for | Designs to choose from | Widgets |
| --- | --- | --- | --: |
${[...families.designs.values()]
  .map(
    ({ name, about, designs }) =>
      `| ${name} | ${about} | ${designs.join(', ') || 'one'} | ${inFamilies.filter((one) => one === name).length} |`,
  )
  .join('\n')}

## Blocks

Sections that fit on any page: ${blocks.domains.length} groups, ${sum(blocks.domains, (d) => d.widgets.length)} blocks and ${sum(
    designed.filter(({ area }) => area === 'blocks'),
    ({ list }) => list.length,
  )} designs.

${designTable(designed.filter(({ area }) => area === 'blocks'))}

## Fields

The catalog describes a product with fields. Each of the ${map.fields.types.length} types has a component for each of ${map.fields.surfaces.length} places: ${map.fields.surfaces.join(', ')}.

${map.fields.types.join(', ')}.
`,
  'lists',
);

await writeSection(
  'docs/layouts.md',
  `
| Kind | What it is | Options |
| --- | --- | --- |
${map.layouts
  .map(
    ({ kind, purpose, options }) =>
      `| ${title(kind)} | ${purpose} | ${options.join(', ')} |`,
  )
  .join('\n')}
`,
  'layouts',
);
await writeSection(
  'docs/layouts.md',
  `
| When | Options |
| --- | --- |
${map.interactions
  .map(({ name, options }) => `| ${title(name)} | ${options.join(', ')} |`)
  .join('\n')}
`,
  'interactions',
);
await writeSection(
  'docs/layouts.md',
  `
| Preset | Feels like |
| --- | --- |
${map.presets.map(({ name, like }) => `| ${title(name)} | ${title(like)} |`).join('\n')}
`,
  'presets',
);

console.log(
  `${projectsOf(all)} libraries with ${number(libraries.size)} parts, ${number(componentsIn(all))} components, ${number(imports)} imports, no problems.`,
);

function describeArea(area) {
  const { name, purpose, domains: own } = area;
  if (isLarge(area)) {
    return `## ${title(name)}

${purpose}. ${own.length} domains and ${sum(own, (d) => d.widgets.length)} widgets, listed in [Components](components.md#${name}).`;
  }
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

/** Replaces the part of a handwritten page between two comments. */
async function writeSection(file, text, name = 'map') {
  const page = readFileSync(file, 'utf8');
  const [start, end] = [`<!-- ${name} -->`, `<!-- /${name} -->`];
  const [before] = page.split(start);
  const [, after] = page.split(end);
  await write(file, `${before}${start}\n${text}\n${end}${after}`);
}
