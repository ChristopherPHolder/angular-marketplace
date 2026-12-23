/** Several things of one entity: a heading, the things in one of the arrangements, and the way to all of them. */
import { detailPathFor, domainOf } from '../domain.mjs';
import { entityOf } from '../about.mjs';
import { cellFor, columnsOf, optionConstants } from '../fields-view.mjs';
import { arranged, isArrangement } from '../arranged.mjs';
import { arrange } from '../looks.mjs';
import { number, quote, text } from '../options.mjs';
import { namesOf, several } from './about.mjs';
import { WITH_HEADING, family } from './dress.mjs';
import { listPreset } from './presets.mjs';

const VIEWS = {
  card: 'card',
  row: 'row',
  mini: 'tile',
  overlay: 'tile',
  picture: 'tile',
  text: 'row',
};
const LISTING_VIEWS = {
  ...VIEWS,
  small: 'minimal-card',
  overlay: 'overlay-card',
  mini: 'minimal-card',
};

/** One entity in a template, as large as an arrangement has room for. */
export function viewOf(at, entity, kind, { view, item = 'item' } = {}) {
  const { propertyName, name } = entity;
  const path = detailPathFor(domainOf(at.domain), entity);
  const shape = view ?? (name === 'listing' ? LISTING_VIEWS : VIEWS)[kind];
  const link = path ? ` [link]="'${path}/' + ${item}.id"` : '';
  return `<entity-${name}-${shape} [${propertyName}]="${item}"${link} />`;
}

/** Enough to find a handful of them that fit. */
const POOL = 60;

/** One thing on each line, with the columns that say most about it. */
export function tableLook(at, entity, items, label = 'options().title') {
  const columns = columnsOf(entity, 3);
  const { variable } = entity;
  const path = detailPathFor(domainOf(at.domain), entity);
  const title = `{{ item | ${entity.propertyName}Title }}`;
  return {
    doc: 'Lines to compare, with the columns that say most.',
    template: `<ds-table-container [label]="${label} | text">
  <table dsTable>
    <thead>
      <tr>
        <th scope="col">{{ '${entity.label}' | text }}</th>
        ${columns.map(({ label }) => `<th scope="col">{{ '${label}' | text }}</th>`).join('\n        ')}
      </tr>
    </thead>
    <tbody>
      @for (item of ${items}(); track item.id) {
        <tr>
          <th scope="row">${path ? `<a dsLink [coreMarketLink]="'${path}/' + item.id">${title}</a>` : title}</th>
          ${columns.map((field) => `<td>${cellFor(entity, field, 'item')}</td>`).join('\n          ')}
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
    styles: `tbody th { font-weight: 600; text-align: start; }`,
    members: optionConstants(entity, columns),
  };
}

/** What the things in the tests have in common, their place in the order included. */
function inOrder(entity, { sort = '', with: own = '' }) {
  const name = sort.replace(/^-/, '');
  const field = entity.fields.find((one) => one.name === name);
  if (!field || new RegExp(`\\b${name}:`).test(own)) return own;
  const same = {
    date: "'2026-03-02T10:00:00Z'",
    number: '7',
    percentage: '7',
    rating: '4',
    money: "{ amount: 700, currency: 'EUR' }",
  }[field.kind];
  return [own, same && `${name}: ${same}`].filter(Boolean).join(', ');
}

/**
 * @param say.entity what there are several of
 * @param say.doc, say.title, say.empty texts
 * @param say.sort, say.filters which ones, as code
 * @param say.of the entity they belong to, when the page is about one
 * @param say.bySeller true for what the seller behind a listing has besides it
 * @param say.kept `{ call, arrange, clear }` for what somebody keeps themselves, such as
 *   favourites: code that loads them all at once, and that keeps four of them in a test
 * @param say.where which of them, for what no source can look for: code such as
 *   `({ listings }) => listings > 0`. When it fits none of them, all of them show.
 * @param say.all { path, label } where all of them are
 * @param say.as the look when there is one design, such as `rows` or `carousel`. A grid otherwise.
 * @param say.views by design: a view of the entity instead of the usual one
 * @param say.arrangements by design: the look to use instead of the one with its name
 */
export const collection = (say) =>
  Object.assign(collected(say), { preset: (at) => listPreset(at, say) });

const collected = family((at, say) => {
  const entity = entityOf(say.entity);
  const { plural, variable } = namesOf(entity);
  const id =
    say.of && `${entityOf(say.of).variable.replace(/^shop$/, 'store')}Id`;
  const filters = [
    say.filters,
    id && `...(this.${id} && { ${id}: this.${id} })`,
  ]
    .filter(Boolean)
    .join(', ');
  const { bySeller, kept } = say;
  const request = [
    say.sort && `sort: '${say.sort}'`,
    (filters || bySeller) &&
      `filters: { ${[filters, bySeller && 'sellerId'].filter(Boolean).join(', ')} }`,
    // One more, because the one on the page is left out.
    say.where
      ? `pageSize: ${POOL}`
      : `pageSize: this.options.count${bySeller ? ' + 1' : ''}`,
  ]
    .filter(Boolean)
    .join(', ');
  const base = several(at, say.entity, {
    request: bySeller ? '' : `{ ${request} }`,
    empty: say.empty,
    with: bySeller ? "sellerId: 'demo:1'" : inOrder(entity, say),
    bySeller,
  });
  if (bySeller) {
    const [one] = base.resources;
    one.call = `this.store.${plural}(() => {
    const sellerId = this.sellerId();
    return sellerId ? { ${request} } : undefined;
  })`;
    one.isEmpty = '!others().length';
    one.failing = `${plural}.error() || offered.error()`;
    one.again = `offered.reload(); ${plural}.reload()`;
    base.inputs = [{ ...base.inputs[0], value: 'others()' }];
    base.mount.context = "{ listingId: 'demo:4' }";
    base.mount.emptySeed = `{ ${plural}: ${entity.propertyName}Mother.list(4).slice(3) }`;
  }
  if (say.where) {
    base.inputs = [{ ...base.inputs[0], value: 'shown()' }];
  }
  if (kept) {
    const [one] = base.resources;
    one.call = kept.call;
    one.isEmpty = '!shown().length';
    base.injects = [base.injects, kept.injects].filter(Boolean).join('\n');
    base.inputs = [{ ...base.inputs[0], value: 'shown()' }];
    base.mount.arrange = kept.arrange;
    base.mount.providers = kept.providers;
    base.testing = [...base.testing, ...(kept.testing ?? [])];
  }
  const named = at.designs?.length ? at.designs : [say.as ?? 'grid'];
  const designs = Object.fromEntries(
    named.map((design) => {
      const look = say.arrangements?.[design] ?? design;
      return [
        design,
        {
          ...(look === 'table'
            ? tableLook(at, entity, plural)
            : isArrangement(look) && !say.designs?.[design] && !say.cell
              ? {
                  isArrangement: true,
                  template: arranged(entity, look, {
                    items: `${plural}()`,
                    label: 'options().title',
                    link: detailPathFor(domainOf(at.domain), entity),
                    view: say.views?.[design],
                    isEven: true,
                  }),
                }
              : arrange(look, {
                  items: plural,
                  ownCells: true,
                  // What has a small view fits twice on a phone.
                  pairs: ['listing', 'category'].includes(say.entity),
                  isCounted: true,
                  track: 'item.id',
                  type: entity.typeName,
                  label: 'options().title',
                  group: say.group,
                  cell: (kind) =>
                    say.cell?.(design, kind) ??
                    viewOf(at, entity, kind, { view: say.views?.[design] }),
                })),
          ...say.designs?.[design],
        },
      ];
    }),
  );
  const title = entity.title ?? 'title';
  return {
    ...base,
    injects: id
      ? `${base.injects}\n  private readonly ${id} = this.widget.context['${id}'];`
      : base.injects,
    doc: say.doc,
    options: [
      text('title', 'Heading', say.title),
      number('count', 'How many at most', say.count ?? 6, 1, 24),
      ...(say.options ?? []),
    ],
    above: `<h2>{{ options.title | text }}</h2>`,
    below:
      say.below ??
      (say.all
        ? `<a dsLink look="standalone" coreMarketLink="${say.all.path}">{{ ${quote(say.all.label).replaceAll('"', "'")} | text }}</a>`
        : undefined),
    members:
      say.members ??
      (bySeller
        ? `  protected readonly others = computed(() =>
    (this.${plural}.hasValue() ? (this.${plural}.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.widget.context['listingId'])
      .slice(0, this.options.count),
  );`
        : kept
          ? `  protected readonly shown = computed(() =>
    (this.${plural}.hasValue() ? (this.${plural}.value() ?? []) : [])${kept.without ? `.filter(({ id }) => id !== ${kept.without})` : ''}.slice(0, this.options.count),
  );`
          : say.where
            ? `  protected readonly shown = computed(() => {
    const all = this.${plural}.hasValue() ? (this.${plural}.value()?.items ?? []) : [];
    const fitting = all.filter(${say.where});
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });`
            : ''),
    parts: say.parts ?? [],
    styles: `${WITH_HEADING}${say.all ? '\na[dsLink] { display: inline-block; margin-block-start: calc(var(--space) * 4); }' : ''}`,
    designs,
    skeleton: named.every((design) => /row|list/.test(design))
      ? 'list'
      : 'grid',
    proof:
      say.proof ??
      `${sampleTitle(`${entity.propertyName}Mother.list(1)[0]`, title)}`,
    tests: [
      ...(say.moreTests ?? []),
      ...(say.tests ?? [
        `  it('shows no more than the market wants', async () => {
    mount${at.name}({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(${entity.propertyName}Mother.list(4).map((one) => ${sampleTitle('one', title)}))];
    const shown = () => names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });`,
        `  it('leaves the heading to a tab around it', async () => {
    mount${at.name}({ label: 'In a tab' });

    await screen.findAllByText(${sampleTitle(`${entity.propertyName}Mother.list(1)[0]`, title)});
    expect(screen.queryByRole('heading', { name: ${quote(say.title)} })).toBeNull();
  });`,
      ]),
    ],
  };
});

/** The name of a sample in a test, also where it is made of several fields. */
const sampleTitle = (item, title) =>
  title.includes('{')
    ? `\`${title.replace(/\{(\w+)\}/g, (_, field) => `\${${item}.${field}}`)}\``
    : `${item}.${title}`;
