/** Pages that need no id: a home, a report, a bag. Figures on top, then what matters, then where to go on. */
import { entityOf } from './about.mjs';
import { detailPathFor } from './domain.mjs';
import { needsApi, tag } from './page-list.mjs';
import { HEADING_STYLES, component, describePage, framed, headingOf, said, spec, titleOf } from './pages.mjs';
import { SPECIAL_PAGES } from './special-pages.mjs';
import { many, nameMany } from './stores.mjs';
import { REPORTS, SPLITS } from './topics.mjs';

export function overviewParts({ domain, page }) {
  const special = SPECIAL_PAGES[page.configName];
  if (special) return special({ domain, page });
  const at = { domain, page, name: page.className };
  at.prefix = tag(at);
  if (domain.area.core.includes('reporting') && REPORTS[domain.path]) return reportParts(at);
  const entity = page.entity ? entityOf(page.entity) : domain.main ?? domain.others[0];
  Object.assign(at, {
    entity,
    call: entity === domain.main ? 'list' : many(entity),
    link: detailPathFor(domain, entity),
    links: domain.pages.filter((one) => one !== page && !one.needsId),
    counts: entity === domain.main ? entity.statuses.slice(0, 4) : [],
  });
  return [homePart(at), homeHeader(at), homeFigures(at), homeMain(at), ...[homeRelated(at)].flat(), homeSkeleton(at), homeSpec(at)];
}

/** Which way a report is drawn, by its page. */
const DRAWN = {
  'sales-funnel': 'funnel',
  'drop-off': 'funnel',
  'revenue-by-listing': 'bars',
  'sales-by-category': 'bars',
  'widget-performance': 'bars',
  'seller-performance': 'bars',
  traffic: 'area',
  revenue: 'area',
  'market-sales': 'area',
  engagement: 'area',
};

function reportParts({ domain, page, name, prefix }) {
  const metrics = REPORTS[domain.path];
  const split = SPLITS[domain.path];
  const drawn = split ? (DRAWN[page.slug] ?? 'line') : DRAWN[page.slug] === 'area' ? 'area' : 'line';
  const constant = `${domain.name.replaceAll('-', '_').toUpperCase()}_METRICS`;
  const [first] = metrics;
  const usesParts = Boolean(split);
  const chart = {
    line: `<core-line-chart [label]="label() | text" [categories]="days()" [series]="series()" [format]="format()" />`,
    area: `<core-area-chart [label]="label() | text" [categories]="days()" [series]="series()" [format]="format()" />`,
    bars: `<core-horizontal-bar-chart [label]="label() | text" [values]="slices()" [format]="format()" />`,
    funnel: `<core-funnel-chart [label]="label() | text" [steps]="slices()" [format]="format()" />`,
  }[drawn];
  const drawsParts = ['bars', 'funnel'].includes(drawn);
  const notes = page.notes;
  const splitLabel = split && split[0].toUpperCase() + split.slice(1);
  return [
    component({
      name,
      doc: `${titleOf(page)}: ${page.intro}`,
      before: `/** Percentages and money are written differently from plain numbers. */
const formatFor = (unit: string, currency: string): Intl.NumberFormatOptions =>
  unit === 'money' ? { style: 'currency', currency, maximumFractionDigits: 0 } : { maximumFractionDigits: 1 };`,
      template: framed(
        page,
        `<${prefix}-header [(range)]="range" />
<${prefix}-figures [figures]="figures()" [(chosen)]="chosen" />
@if (failed()) {
  <core-error-message message="We couldn’t count this" (retry)="reload()" />
} @else if (report(); as shown) {
  <${prefix}-main-section [label]="chosenOne().label" [report]="shown" [format]="chosenOne().format"${drawsParts ? ' [parts]="parts.value() ?? []"' : ''} />
  ${usesParts || notes.length ? `<${prefix}-related-section${usesParts ? ` [parts]="parts.value() ?? []" [format]="${drawsParts ? 'firstFormat' : 'firstFormat'}"` : ''} />` : ''}
} @else {
  <${prefix}-skeleton />
}`,
      ),
      members: `  private readonly store = inject(${domain.storeName});
  private readonly currency = inject(MarketStore).configuration().currency;

  protected readonly range = signal<DateRange>(rangeOf('last-30-days', toDay(new Date())));
  private readonly reports = ${constant}.map(({ name, label, unit }) => ({
    name,
    label,
    format: formatFor(unit, this.currency),
    report: this.store.report(name, this.range),
  }));
  ${usesParts ? `protected readonly parts = this.store.parts(this.range);\n  protected readonly firstFormat = this.reports[0].format;` : ''}

  /** The number the chart shows. */
  protected readonly chosen = signal<string>(${constant}[0].name);
  protected readonly chosenOne = computed(() => this.reports.find(({ name }) => name === this.chosen()) ?? this.reports[0]);
  protected readonly report = computed(() => {
    const { report } = this.chosenOne();
    return report.hasValue() ? report.value() : undefined;
  });
  protected readonly failed = computed(() => Boolean(this.chosenOne().report.error()));
  protected readonly figures = computed((): readonly ${name}Figure[] =>
    this.reports.map(({ name, label, format, report }) => ({
      name,
      label,
      format,
      report: report.hasValue() ? report.value() : undefined,
    })),
  );

  constructor() {
    ${describePage(domain, page)}
  }

  protected reload(): void {
    for (const { report } of this.reports) report.reload();
  }`,
    }),
    component({
      name: `${name}Header`,
      doc: 'What this counts, and for which days.',
      template: `${headingOf(page)}
<core-date-range-picker [(range)]="range" />`,
      styles: `:host { display: flex; flex-wrap: wrap; align-items: start; justify-content: space-between; gap: calc(var(--space) * 4); }\n${HEADING_STYLES}`,
      members: '  readonly range = model.required<DateRange>();',
    }),
    component({
      name: `${name}Figures`,
      doc: 'Each number with how it changed. Pressing one draws it below.',
      before: `export interface ${name}Figure {
  readonly name: string;
  readonly label: string;
  readonly format: Intl.NumberFormatOptions;
  readonly report: MetricReport | undefined;
}`,
      template: `@for (figure of figures(); track figure.name) {
  <button type="button" [attr.aria-pressed]="figure.name === chosen()" (click)="chosen.set(figure.name)">
    <core-metric-tile [label]="figure.label | text" [report]="figure.report" [format]="figure.format"${metrics.some(([one]) => /refund|cost|empty|answer-time|claims|cases|spend/.test(one)) ? ' [lessIsBetter]="isBadWhenHigh(figure.name)"' : ''} />
  </button>
}`,
      styles: `:host { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 6); }
button { padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; text-align: start; cursor: pointer; }
button[aria-pressed='true'] { border-color: var(--color-primary); box-shadow: inset 0 -3px var(--color-primary); }
button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }`,
      members: `  readonly figures = input.required<readonly ${name}Figure[]>();
  readonly chosen = model.required<string>();
${
  metrics.some(([one]) => /refund|cost|empty|answer-time|claims|cases|spend/.test(one))
    ? `
  /** Fewer of these is good news. */
  protected isBadWhenHigh(name: string): boolean {
    return [${metrics.filter(([one]) => /refund|cost|empty|answer-time|claims|cases|spend/.test(one)).map(([one]) => `'${one}'`).join(', ')}].includes(name);
  }`
    : ''
}`,
    }),
    component({
      name: `${name}MainSection`,
      doc: drawsParts ? `Where most of it is, split by ${split}.` : 'The chosen number, day by day.',
      template: `<ds-card>
  <h2>{{ label() | text }}</h2>
  ${chart}
  <p>{{ '{count} days, compared with as many before' | text: { count: report().days.length } }}</p>
</ds-card>`,
      styles: `h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.125rem; }
p { margin: calc(var(--space) * 3) 0 0; color: var(--color-text-muted); font-size: 0.875rem; }`,
      members: `  readonly label = input.required<string>();
  readonly report = input.required<MetricReport>();
  readonly format = input<Intl.NumberFormatOptions>({});
${
  drawsParts
    ? `  readonly parts = input.required<readonly BreakdownPart[]>();

  protected readonly slices = computed(() => [...this.parts()].sort((a, b) => b.value - a.value).slice(0, 8));`
    : `
  protected readonly days = computed(() => daysIn(this.report().range).map((day) => day.slice(5)));
  protected readonly series = computed(() => [{ name: this.label(), values: this.report().days }]);`
}`,
    }),
    ...(usesParts || notes.length
      ? [
          component({
            name: `${name}RelatedSection`,
            doc: usesParts ? `The same by ${split}, with what changed.` : 'What to do about it.',
            template: `${
              usesParts
                ? `<ds-card>
  <h2>{{ '${metrics[0][1]} by ${split}' | text }}</h2>
  <core-breakdown-table [label]="'${metrics[0][1]} by ${split}' | text" [partLabel]="'${splitLabel}' | text" [valueLabel]="'${metrics[0][1]}' | text" [parts]="parts()" [format]="format()" />
</ds-card>`
                : ''
            }
${notes.map(({ heading, text }) => `<ds-alert>\n  <strong>${said(heading)}</strong>\n  ${said(text)}\n</ds-alert>`).join('\n')}`,
            styles: `:host { display: grid; gap: calc(var(--space) * 4); margin-block-start: calc(var(--space) * 6); }
h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.125rem; }`,
            members: usesParts
              ? `  readonly parts = input.required<readonly BreakdownPart[]>();
  readonly format = input<Intl.NumberFormatOptions>({});`
              : '',
          }),
        ]
      : []),
    component({
      name: `${name}Skeleton`,
      doc: 'The shape of the report while it counts.',
      template: `<ds-skeleton-group [label]="'Loading' | text">
  <ds-skeleton width="30%" height="1.5rem" shape="block" />
  <ds-skeleton shape="block" height="18rem" />
</ds-skeleton-group>`,
      styles: 'ds-skeleton-group { display: grid; gap: calc(var(--space) * 4); }',
      members: '',
    }),
    spec(
      name,
      `describe(${name}, () => {
  it('counts what it is about', async () => {
    openPage();

    expect((await screen.findAllByText('${first[1]}')).length).toBeGreaterThan(0);
    expect(await screen.findByText('30 days, compared with as many before')).toBeInstanceOf(HTMLElement);
  });

  ${
    metrics[1]
      ? `it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(await screen.findByRole('button', { name: /${metrics[1][1]}/ }));

    expect(await screen.findByRole('heading', { name: '${metrics[1][1]}' })).toBeInstanceOf(HTMLElement);
  });`
      : ''
  }

  ${
    usesParts
      ? `it('says what it is made of', async () => {
    openPage();

    expect((await screen.findAllByText('Harbour')).length).toBeGreaterThan(0);
  });`
      : ''
  }

  it('can be tried again when it fails', async () => {
    const api = openPage({ isDown: true });
    const again = await screen.findByRole('button', { name: 'Try again' });

    answer(api);
    await userEvent.click(again);

    expect(await screen.findByText('30 days, compared with as many before')).toBeInstanceOf(HTMLElement);
  });

  function openPage({ isDown = false }: { readonly isDown?: boolean } = {}) {
    TestBed.configureTestingModule({
      providers: [provide${domain.typeName}Fakes(), provideApiClientFake(), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(${name});
    return api;
  }

  function answer(api: ApiClientFake): void {
    ${metrics.map(([one], index) => `api.onGet('reports/${one}', answerMetric('${one}', { perDay: ${(index + 2) * 3} }));`).join('\n    ')}
    ${usesParts ? `api.onGet('reports/${first[0]}/by/${split}', [
      { label: 'Harbour', value: 64, before: 50 },
      { label: 'Old town', value: 31, before: 40 },
    ]);` : ''}
  }
});
`,
    ),
  ].filter(Boolean);
}

/** What a store counts for each status, in words. */
function homePart({ domain, page, name, prefix, call, counts, entity, links }) {
  const notes = page.notes.length > 0;
  return component({
    name,
    doc: `${titleOf(page)}: ${page.intro}`,
    before: Object.keys(page.base).length
      ? `const REQUEST: ListRequest = { filters: { ${Object.entries(page.base).map(([key, value]) => `${key}: '${value}'`).join(', ')} }, pageSize: 6 };`
      : 'const REQUEST: ListRequest = { pageSize: 6 };',
    template: framed(
      page,
      `<${prefix}-header />
${counts.length ? `<${prefix}-figures [counts]="counts" />` : `<${prefix}-figures [total]="total()" />`}
@if (${call}.hasValue()) {
  <${prefix}-main-section [items]="${call}.value()?.items ?? []" />
} @else if (${call}.error()) {
  <core-error-message message="We couldn’t load this page" (retry)="${call}.reload()" />
} @else {
  <${prefix}-skeleton />
}
${links.length || notes ? `<${prefix}-related-section />` : ''}`,
    ),
    members: `  private readonly store = inject(${domain.storeName});

  protected readonly ${call} = this.store.${call}(() => REQUEST);
  ${counts.length ? '' : `protected readonly total = computed(() => (this.${call}.hasValue() ? this.${call}.value()?.total : undefined));`}
${
  counts.length
    ? `  protected readonly counts = {
    ${counts.map(({ value }) => `'${value}': this.store.count({ status: '${value}' })`).join(',\n    ')},
  };`
    : ''
}

  constructor() {
    ${describePage(domain, page)}
  }`,
    entity,
  });
}

const homeHeader = ({ name, page }) =>
  component({
    name: `${name}Header`,
    doc: 'What this page is for.',
    template: headingOf(page),
    styles: HEADING_STYLES,
    members: '',
  });

const homeFigures = ({ name, counts, entity }) =>
  component({
    name: `${name}Figures`,
    doc: counts.length ? `How many ${nameMany(entity)} there are in each state.` : `How many ${nameMany(entity)} there are.`,
    template: `<ds-stat-group divided>
  ${
    counts.length
      ? `@for (figure of figures; track figure.status) {
    <ds-stat [label]="figure.label | text" [value]="(counts()[figure.status]() ?? 0) | number" />
  }`
      : `<ds-stat [label]="'${entity.labelMany}' | text" [value]="(total() ?? 0) | number" />`
  }
</ds-stat-group>`,
    styles: ':host { display: block; margin-block-end: calc(var(--space) * 8); }',
    members: counts.length
      ? `  readonly counts = input.required<Readonly<Record<(typeof FIGURES)[number]['status'], Signal<number | undefined>>>>();

  protected readonly figures = FIGURES;`
      : '  readonly total = input<number>();',
    before: counts.length
      ? `const FIGURES = [
  ${counts.map(({ value, label }) => `{ status: '${value}', label: '${label}' }`).join(',\n  ')},
] as const;`
      : '',
  });

const homeMain = ({ name, entity, link, domain }) => {
  const view = domain.access === 'anyone' ? 'card' : 'row';
  return component({
    name: `${name}MainSection`,
    doc: `The newest ${nameMany(entity)}.`,
    template: `<h2>{{ 'The newest' | text }}</h2>
@if (items().length) {
  <ul>
    @for (${entity.variable} of items(); track ${entity.variable}.id) {
      <li><entity-${entity.name}-${view} [${entity.propertyName}]="${entity.variable}"${link ? ` [link]="'${link}/' + ${entity.variable}.id"` : ''} /></li>
    }
  </ul>
} @else {
  <ds-empty-state icon="${entity.icon}" [level]="3" [heading]="'Nothing here yet' | text">
    <p>{{ 'What is new shows up here first.' | text }}</p>
  </ds-empty-state>
}`,
    styles: `h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.375rem; }
ul { display: grid; ${view === 'card' ? 'grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); ' : ''}gap: calc(var(--space) * ${view === 'card' ? 5 : 3}); margin: 0; padding: 0; list-style: none; }`,
    members: `  readonly items = input.required<readonly ${entity.typeName}[]>();`,
  });
};

function homeRelated({ name, links, page }) {
  if (!links.length && !page.notes.length) return [];
  return component({
    name: `${name}RelatedSection`,
    doc: 'Good to know, and where to go from here.',
    template: `${page.notes
      .map(({ heading, text }) => `<section>\n  <h2>${said(heading)}</h2>\n  <p>${said(text)}</p>\n</section>`)
      .join('\n')}
${
  links.length
    ? `<nav [attr.aria-label]="'More about this' | text">
  ${links
    .map(
      (link) => `<a coreMarketLink="${link.path}">
    <strong>${said(titleOf(link))}</strong>
    <span>${said(link.intro)}</span>
  </a>`,
    )
    .join('\n  ')}
</nav>`
    : ''
}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 5); margin-block-start: calc(var(--space) * 10); }
h2 { margin: 0 0 calc(var(--space) * 1); font-family: var(--font-heading); font-size: 1.125rem; }
p { max-inline-size: 65ch; margin: 0; color: var(--color-text-muted); }
nav { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: calc(var(--space) * 3); }
a { display: grid; align-content: start; gap: var(--space); padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); color: inherit; text-decoration: none; }
a span { color: var(--color-text-muted); font-size: 0.875rem; }
a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
@media (hover: hover) { a:hover { border-color: var(--color-primary); } }`,
    members: '',
  });
}

const homeSkeleton = ({ name, entity, domain }) =>
  component({
    name: `${name}Skeleton`,
    doc: 'Keeps the place free while the newest load.',
    template: `<entity-${entity.name}-skeleton like="${domain.access === 'anyone' ? 'card' : 'row'}" [count]="3" />`,
    members: '',
  });

function homeSpec({ domain, page, name, entity, counts, links, call }) {
  const { typeName: Type, propertyName } = entity;
  const seed = many(entity);
  const link = links[0];
  const note = page.notes[0];
  return spec(
    name,
    `describe(${name}, () => {
  it('shows the newest', async () => {
    openPage({ ${seed}: [${propertyName}Mother.build({ id: 'demo:3' })] });

    expect((await screen.findAllByText(${propertyName}Title(${propertyName}Mother.build({ id: 'demo:3' })))).length).toBeGreaterThan(0);
  });

  ${
    counts.length
      ? `it('counts what is in each state', async () => {
    openPage({ ${seed}: ${propertyName}Mother.list(3, { status: '${counts[0].value}' }) });

    await expect
      .poll(() => screen.getAllByText('${counts[0].label}').map((label) => label.closest('ds-stat')?.textContent).join(' '))
      .toContain('3');
  });

  `
      : ''
  }it('says so when there is nothing yet', async () => {
    openPage({ ${seed}: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(${propertyName}Title(${propertyName}Mother.list(5)[0]))).length).toBeGreaterThan(0);
  });

  ${
    link
      ? `it('leads on to the other pages', async () => {
    openPage();

    expect((await screen.findByRole('link', { name: /${titleOf(link).replaceAll("'", '’')}/ })).getAttribute('href')).toBe('/wheels/${link.path}');
  });`
      : note
        ? `it('says what is good to know', async () => {
    openPage();

    expect(await screen.findByRole('heading', { name: '${note.heading.replaceAll("'", '’')}' })).toBeInstanceOf(HTMLElement);
  });`
        : ''
  }

  function openPage(seed: ${domain.typeName}Seed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provide${domain.typeName}Fakes(seed), ${needsApi(domain) ? 'provideApiClientFake(), ' : ''}provideRouter([])],
    });
    const fake = TestBed.inject(${Type}RepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(${name});
    return fake;
  }
});
`,
  );
}

