/**
 * `npm run map`: checks the plan, and writes the lists in `docs/` that come from
 * it or from the code. The text around them is written by hand.
 */
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { readAhead, textOf } from '../libraries/files.mjs';
import { findImports } from '../libraries/imports.mjs';
import { findParts, packageOf } from '../libraries/parts.mjs';
import {
  accessTo,
  designsOf,
  families,
  findProblems,
  isAlwaysOn,
  map,
} from './plan.mjs';

const problems = findProblems();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const number = (value) => value.toLocaleString('en');
const sum = (list, value) => list.reduce((total, one) => total + value(one), 0);
const title = (name) => name[0].toUpperCase() + name.slice(1);
const code = (names) => names.map((name) => `\`${name}\``).join(', ');
const chart = (lines) => `\`\`\`mermaid\n${lines.trim()}\n\`\`\``;
/** @param columns right-aligned when they end with `:` */
const table = (columns, rows) =>
  [
    columns.map((name) => name.replace(/:$/, '')),
    columns.map((name) => (name.endsWith(':') ? '--:' : '---')),
    ...rows,
  ]
    .map((cells) => `| ${cells.join(' | ')} |`)
    .join('\n');

const root = fileURLToPath(new URL('../..', import.meta.url));
await readAhead(join(root, 'libs'));
const parts = [...findParts(root).values()].map((part) => {
  const src = join(root, 'libs', part.path, 'src');
  return { ...part, imports: importsOf(src), components: componentsIn(src) };
});

const under = (folder) =>
  parts.filter(({ path }) => path.startsWith(`${folder}/`));
const librariesIn = (list) =>
  new Set(list.map(({ path }) => packageOf(path))).size;
const countIn = (list) => sum(list, ({ components }) => components);
const domains = map.areas.flatMap((area) =>
  area.domains.map((domain) => ({
    ...domain,
    area,
    path: `${area.name}/${domain.name}`,
  })),
);

const GROUPS = {
  buying: 'Buying',
  selling: 'Selling',
  everyone: 'For everyone',
  market: 'Running a market',
  company: 'Running the company',
  platform: 'Running the platform',
};

await write('map', {
  pieces: chart(`
flowchart TB
  app["<b>App</b><br/>loads the market, knows every area"]
  subgraph areas["${map.areas.length} areas"]
    direction LR
${Object.entries(GROUPS)
  .map(
    ([group, label]) =>
      `    ${group}["<b>${label}</b><br/>${map.areas
        .filter((area) => area.group === group)
        .map(({ name }) => name)
        .join('<br/>')}"]`,
  )
  .join('\n')}
    ${Object.keys(GROUPS).join(' ~~~ ')}
  end
  entities["<b>Entities</b><br/>listing, order, user, seller and ${map.entities.length - 4} more"]
  core["<b>Core</b><br/>configuration, widgets, notifications and ${map.core.length - 3} more"]
  base["<b>Design system</b> and <b>toolkit</b><br/>buttons, dialogs, money, dates"]
  sources["<b>Sources</b>, on the server<br/>${map.sources.length} outside systems"]
  app --> areas --> entities --> core --> base
  app --> sources --> entities`),
  size: sizes(),
  areas: map.areas.map(describeArea).join('\n\n'),
});

const BUSIEST = 'listing/details';
await write('connections', {
  busiest: busiestPage(),
  entities: entityTable(),
  reach: table(
    ['Part', 'Depended on by:'],
    [
      'core/api/data-access',
      'core/kinds/ui',
      'core/reporting/ui',
      'entities/listing/ui',
      'entities/order/data-access',
      'purchase/bag/data-access',
      'listing/reviews/data-access',
    ].map((path) => [`\`${path}\``, number(countDependants(path))]),
  ),
  links: [
    ['Widgets', 'widget', 'Owned by', 'Shown in'],
    ['Actions', 'action', 'Started in', 'Handled by'],
    ['Topics', 'topic', 'Pushed by', 'Listened to by'],
  ]
    .map(
      ([heading, via, from, to]) =>
        `### ${heading}\n\n${table(
          [title(via), from, to],
          map.links
            .filter((link) => link.via === via)
            .map((link) => [link.name, `\`${link.from}\``, `\`${link.to}\``]),
        )}`,
    )
    .join('\n\n'),
});

const MECHANISMS = {
  market: 'Decides what this market is',
  page: 'Builds the page',
  live: 'Keeps people informed',
  base: 'Everything relies on',
};
await write('core', {
  map: `${chart(`
flowchart TB
${Object.entries(MECHANISMS)
  .map(
    ([group, label]) =>
      `  ${group}["<b>${label}</b><br/>${map.core
        .filter((mechanism) => mechanism.group === group)
        .map(({ name }) => name)
        .join(', ')}"]`,
  )
  .join('\n')}
  market --> page & live --> base`)}

${table(
  ['Mechanism', 'What it does'],
  map.core.map(({ name, purpose }) => [`\`${name}\``, purpose]),
)}`,
});

await write('access', {
  map: table(
    ['Area', 'Anyone', 'Signed in', 'With permission'],
    map.areas.map((area) => [
      `\`${area.name}\``,
      ...['anyone', 'signed-in', 'permission'].map((access) =>
        whoOpens(area, access),
      ),
    ]),
  ),
});

await write('white-label', {
  map: switches(),
  sources: table(
    ['Source', 'Stands for', 'Provides'],
    map.sources.map(({ name, like, provides }) => [
      `\`${name}\``,
      like,
      name === 'demo'
        ? 'everything'
        : provides.map((path) => path.split('/')[1]).join(', '),
    ]),
  ),
});

await write('components', { map: componentTable(), lists: designLists() });

await write('layouts', {
  layouts: table(
    ['Kind', 'What it is', 'Options'],
    map.layouts.map(({ kind, purpose, options }) => [
      title(kind),
      purpose,
      options.join(', '),
    ]),
  ),
  interactions: table(
    ['When', 'Options'],
    map.interactions.map(({ name, options }) => [
      title(name),
      options.join(', '),
    ]),
  ),
  presets: table(
    ['Preset', 'Feels like'],
    map.presets.map(({ name, like }) => [title(name), title(like)]),
  ),
});

console.log(
  `${librariesIn(parts)} libraries with ${number(parts.length)} parts and ${number(countIn(parts))} components, no problems.`,
);

function sizes() {
  const row = (label, group, own, folder) => {
    const list = under(folder);
    return [
      label,
      group,
      own ? own.length : '',
      own ? sum(own, ({ pages }) => pages.length) : '',
      own ? sum(own, ({ widgets }) => widgets.length) : '',
      librariesIn(list),
      list.length,
      number(countIn(list)),
    ];
  };
  const LAYERS = [
    ['[Entities](connections.md#entities)', 'entities'],
    ['[Sources](white-label.md#sources-where-the-data-comes-from)', 'sources'],
    ['[Core](core.md)', 'core'],
    ['[Fields](components.md#fields)', 'fields'],
    ['[Layouts](layouts.md)', 'layouts'],
    ['[Interactions](layouts.md#interactions)', 'interactions'],
    ['Design system', 'design-system'],
    ['Toolkit', 'toolkit'],
    ['Shell', 'shell'],
    ['Server', 'server'],
  ];
  const TYPES = {
    feature: 'A page opened by a route, or a few that always change together',
    widget: 'A self-contained piece that a layout can place on any page',
    ui: 'Presentational components',
    'data-access': 'State and API calls',
    testing: 'Fakes and sample data for the tests of other parts',
    shell: "A domain's routes, and how the app gives them an address",
    registration: 'The names of what an area has, and where to load it',
    util: 'Types and plain functions',
    server: 'Runs on the server only',
    contract: 'What the app needs from a source, as an interface',
  };
  return `${table(
    [
      'Piece',
      'Part of',
      'Domains:',
      'Pages:',
      'Widgets:',
      'Libraries:',
      'Parts:',
      'Components:',
    ],
    [
      ...map.areas.map((area) =>
        row(
          `[\`${area.name}\`](#${area.name})`,
          GROUPS[area.group],
          area.domains,
          area.name,
        ),
      ),
      ...LAYERS.map(([label, folder]) => row(label, '', undefined, folder)),
      [
        '**Total**',
        '',
        domains.length,
        sum(domains, ({ pages }) => pages.length),
        sum(domains, ({ widgets }) => widgets.length),
        librariesIn(parts),
        parts.length,
        countIn(parts),
      ].map((cell) =>
        typeof cell === 'number' ? `**${number(cell)}**` : cell,
      ),
    ],
  )}

${table(
  ['Type', 'Parts:', 'Holds'],
  Object.entries(TYPES).map(([type, holds]) => [
    `\`${type}\``,
    number(parts.filter((part) => part.type === type).length),
    holds,
  ]),
)}`;
}

function describeArea({ name, purpose, note, domains: own }) {
  return `### ${title(name)}

${purpose}.${note ? ` ${note}` : ''}

${table(
  ['Domain', 'What it is for', 'Pages', 'Widgets'],
  own.map((domain) => [
    `\`${domain.name}\``,
    domain.purpose,
    domain.pages.join(', '),
    domain.widgets.join(', '),
  ]),
)}`;
}

function busiestPage() {
  const shown = map.links.filter(
    ({ via, to }) => via === 'widget' && to === BUSIEST,
  );
  const started = map.links.filter(
    ({ via, from }) => via === 'action' && from === BUSIEST,
  );
  const areas = new Set(shown.map(({ from }) => from.split('/')[0]));
  areas.delete(BUSIEST.split('/')[0]);
  return `\`${BUSIEST}\` shows widgets from ${areas.size} other areas and can start actions in more, without importing any of them.

${chart(`
flowchart LR
  shown["<b>Widgets it shows</b><br/>${shown.map(({ name, from }) => `${name}, from ${from}`).join('<br/>')}"]
  started["<b>Actions it starts</b><br/>${started.map(({ name, to }) => `${name}, in ${to}`).join('<br/>')}"]
  shown --> page["<b>${BUSIEST}</b>"] --> started`)}`;
}

function entityTable() {
  const own = (path) => path.split('/').slice(0, 2).join('/');
  const users = new Map(map.entities.map((name) => [name, new Set()]));
  for (const { path, layer, imports } of parts) {
    if (layer !== 'area' && layer !== 'entities') continue;
    for (const target of imports) {
      if (!target.startsWith('entities/') || own(target) === own(path))
        continue;
      users
        .get(target.split('/')[1])
        .add(layer === 'area' ? path.split('/')[0] : path.split('/')[1]);
    }
  }
  return table(
    ['Entity', 'Areas and other entities that use it'],
    [...users].map(([name, by]) => [`\`${name}\``, [...by].sort().join(', ')]),
  );
}

function whoOpens(area, access) {
  const own = area.domains.filter(
    (domain) => accessTo(area, domain) === access,
  );
  // Too many to read.
  if (own.length === area.domains.length && own.length > 14) return 'all';
  return own
    .map(({ name, signedInPages }) =>
      signedInPages && access === 'anyone'
        ? `${name} (except ${signedInPages.join(', ')})`
        : name,
    )
    .join(', ');
}

function switches() {
  const optionalIn = (area) =>
    area.domains.filter((domain) => !isAlwaysOn(area, domain));
  const rows = map.areas.map((area) => {
    const optional = optionalIn(area);
    const fixed = area.domains.filter((domain) => isAlwaysOn(area, domain));
    const names = optional.map(({ name, uses }) => {
      const needs = uses.filter((used) =>
        optional.some((other) => other.name === used),
      );
      return needs.length ? `${name} (needs ${needs.join(', ')})` : name;
    });
    return [
      `\`${area.name}\``,
      optional.length ? fixed.map(({ name }) => name).join(', ') : 'all',
      names.join(', '),
    ];
  });
  return `${sum(map.areas, (area) => optionalIn(area).length)} of the ${domains.length} domains can be switched off:

${table(['Area', 'Always on', 'Can be switched off'], rows)}`;
}

function componentTable() {
  const inAreas = (type) =>
    parts.filter((part) => part.layer === 'area' && part.type === type);
  const rows = [
    ['Pages of areas', inAreas('feature'), 'Those that are like no other'],
    ['Widgets', inAreas('widget'), 'With the designs to choose from'],
    [
      'Shared parts of domains',
      inAreas('ui'),
      'What several pages and widgets of a domain show',
    ],
    [
      'Entities',
      under('entities'),
      'How a kind of thing looks, where it matters',
    ],
    [
      'Core',
      under('core'),
      'Pages and views for every kind of thing, charts, documents',
    ],
    [
      'Fields',
      under('fields'),
      `${map.fields.types.length} types, shown in ${map.fields.surfaces.length} places`,
    ],
    ['Layouts', under('layouts'), 'Frames, page templates and arrangements'],
    ['Design system', under('design-system'), 'Buttons, dialogs, tables'],
  ];
  return table(
    ['Where', 'Components:', 'What they are'],
    [
      ...rows.map(([label, list, what]) => [
        label,
        number(countIn(list)),
        what,
      ]),
      ['**Total**', `**${number(countIn(parts))}**`, 'With the shell'],
    ],
  );
}

function designLists() {
  const designed = domains.flatMap(({ path, designs = {} }) =>
    Object.entries(designs).map(([widget, list]) => [
      widget,
      `\`${path}\``,
      list.join(', '),
    ]),
  );
  const inFamilies = [...families.widgets.values()];
  const withChoice = sum(
    domains,
    (domain) =>
      domain.widgets.filter(
        (widget) => designsOf(domain.area, domain, widget).length,
      ).length,
  );
  return `${withChoice} of the ${number(sum(domains, ({ widgets }) => widgets.length))} widgets have several designs to choose from. These have designs of their own:

${table(['Widget', 'From', 'Designs'], designed)}

## Families of designs

Most widgets belong to one of ${families.designs.size} families, by what they show. The parts they have in common, such as a scale or a timeline, exist once. A few families have two designs on the pages visitors see. Everything else has one, which adapts to the room it gets. \`tools/map/widget-families.txt\` says which widget belongs where.

${table(
  ['Family', 'What it is for', 'Designs to choose from', 'Widgets:'],
  [...families.designs.values()].map(({ name, about, designs }) => [
    name,
    about,
    designs.join(', ') || 'one',
    inFamilies.filter((one) => one === name).length,
  ]),
)}

## Fields

The catalog describes a product with fields. Each of the ${map.fields.types.length} types has a component for each of ${map.fields.surfaces.length} places: ${map.fields.surfaces.join(', ')}.

${map.fields.types.join(', ')}.`;
}

/** The parts that code uses, apart from its tests. */
function importsOf(src) {
  return [...findImports(src).published]
    .filter((name) => name.startsWith('@marketplace/'))
    .map((name) => name.slice('@marketplace/'.length));
}

function componentsIn(src) {
  return sum(
    globSync('**/*.ts', { cwd: src }).filter(
      (file) => !/\.spec\.ts$/.test(file),
    ),
    (file) => textOf(join(src, file)).match(/^@Component\(/gm)?.length ?? 0,
  );
}

function countDependants(path) {
  if (!parts.some((part) => part.path === path))
    throw new Error(`No part ${path}`);
  const reached = new Set([path]);
  let size;
  do {
    size = reached.size;
    for (const part of parts) {
      if (part.imports.some((target) => reached.has(target)))
        reached.add(part.path);
    }
  } while (reached.size > size);
  return reached.size - 1;
}

/** Fills the places between comments such as `<!-- size -->` and `<!-- /size -->`. */
async function write(page, lists) {
  const file = join(root, 'docs', `${page}.md`);
  let text = readFileSync(file, 'utf8');
  for (const [name, list] of Object.entries(lists)) {
    const [start, end] = [`<!-- ${name} -->`, `<!-- /${name} -->`];
    const [from, to] = [text.indexOf(start), text.indexOf(end)];
    if (from < 0 || to < 0)
      throw new Error(`docs/${page}.md has no place for ${name}`);
    text = `${text.slice(0, from)}${start}\n\n${list}\n\n${text.slice(to)}`;
  }
  const options = await resolveConfig(file, { editorconfig: true });
  writeFileSync(file, await format(text, { ...options, filepath: file }));
}
