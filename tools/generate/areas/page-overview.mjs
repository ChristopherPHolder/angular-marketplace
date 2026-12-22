/** Pages that need no id: a home, a report, a bag. Figures on top, then what matters, then where to go on. */
import { gridOf, gridView } from './grids.mjs';
import { entityOf } from './about.mjs';
import { detailPathFor } from './domain.mjs';
import { needsApi, tag } from './page-list.mjs';
import {
  component,
  describePage,
  framed,
  headingOf,
  LANDING,
  said,
  spec,
  titleOf,
} from './pages.mjs';
import { SPECIAL_PAGES } from './special-pages.mjs';
import { many, nameMany } from './stores.mjs';

export function overviewParts({ domain, page }) {
  const special = SPECIAL_PAGES[page.configName];
  if (special) return special({ domain, page });
  const at = { domain, page, name: page.className };
  at.prefix = tag(at);
  const entity = page.entity
    ? entityOf(page.entity)
    : (domain.main ?? domain.others[0]);
  Object.assign(at, {
    entity,
    call: entity === domain.main ? 'list' : many(entity),
    link: detailPathFor(domain, entity),
    links: domain.pages.filter((one) => one !== page && !one.needsId),
    // How many drafts there are is nothing visitors need to know.
    counts:
      entity === domain.main && !domain.isOnShow
        ? entity.statuses.slice(0, 4)
        : [],
  });
  return [
    homePart(at),
    ...(domain.isOnShow ? [] : [homeFigures(at)]),
    homeMain(at),
    ...[homeRelated(at)].flat(),
    homeSpec(at),
  ];
}

function homePart({ domain, page, name, prefix, call, counts, entity, links }) {
  const notes = page.notes.length > 0;
  return component({
    name,
    doc: page.intro,
    before: Object.keys(page.base).length
      ? `const REQUEST: ListRequest = { filters: { ${Object.entries(page.base)
          .map(([key, value]) => `${key}: '${value}'`)
          .join(', ')} }, pageSize: 6 };`
      : 'const REQUEST: ListRequest = { pageSize: 6 };',
    template: framed(
      page,
      `${headingOf(page)}
${domain.isOnShow ? '' : counts.length ? `<${prefix}-figures [counts]="counts" />` : `<${prefix}-figures [total]="total()" />`}
@if (${call}.hasValue()) {
  <${prefix}-main-section [items]="${call}.value().items" />
} @else if (${call}.error()) {
  <core-error-message message="We couldn’t load this page" (retry)="${call}.reload()" />
} @else {
  <entity-${entity.name}-skeleton like="${domain.access === 'anyone' ? 'card' : 'row'}" [count]="3" />
}
${links.length || notes ? `<${prefix}-related-section />` : ''}`,
    ),
    members: `  private readonly store = inject(${domain.storeName});
${page.configName === LANDING ? '  protected readonly market = inject(MarketStore).configuration;' : ''}
  protected readonly ${call} = this.store.${call}(() => REQUEST);
  ${counts.length || domain.isOnShow ? '' : `protected readonly total = computed(() => (this.${call}.hasValue() ? this.${call}.value().total : undefined));`}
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

const homeFigures = ({ name, counts, entity }) =>
  component({
    name: `${name}Figures`,
    doc: counts.length
      ? `How many ${nameMany(entity)} there are in each state.`
      : `How many ${nameMany(entity)} there are.`,
    template: `<ds-stat-group divided>
  ${
    counts.length
      ? `@for (figure of figures; track figure.status) {
    <ds-stat [label]="figure.label | text" [value]="(counts()[figure.status]() ?? 0) | number" />
  }`
      : `<ds-stat [label]="'${entity.labelMany}' | text" [value]="(total() ?? 0) | number" />`
  }
</ds-stat-group>`,
    styles:
      ':host { display: block; margin-block-end: calc(var(--space) * 8); }',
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
      <li><entity-${entity.name}-${view === 'card' ? gridView(entity) : view} [${entity.propertyName}]="${entity.variable}"${link ? ` [link]="'${link}/' + ${entity.variable}.id"` : ''} /></li>
    }
  </ul>
} @else {
  <ds-empty-state icon="${entity.icon}" [level]="3" [heading]="'Nothing here yet' | text">
    <p>{{ 'What is new shows up here first.' | text }}</p>
  </ds-empty-state>
}`,
    styles: `h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.375rem; }
${view === 'card' ? gridOf(entity) : 'ul { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }'}`,
    members: `  readonly items = input.required<readonly ${entity.typeName}[]>();`,
  });
};

function homeRelated({ name, links, page }) {
  if (!links.length && !page.notes.length) return [];
  return component({
    name: `${name}RelatedSection`,
    doc: 'Good to know, and where to go from here.',
    template: `${page.notes
      .map(
        ({ heading, text }) =>
          `<section>\n  <h2>${said(heading)}</h2>\n  <p>${said(text)}</p>\n</section>`,
      )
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

function homeSpec({ domain, page, name, entity, counts, links, call }) {
  const { typeName: Type, propertyName } = entity;
  const seed = many(entity);
  const link = links[0];
  const note = page.notes[0];
  const isKept = Object.keys(page.base).length > 0;
  const ONE = isKept ? 'ONE' : `${propertyName}Mother.list(5)[0]`;
  const newest = isKept
    ? 'ONE'
    : `${propertyName}Mother.build({ id: 'demo:3' })`;
  return spec(
    name,
    `${
      isKept
        ? `/** One that belongs on this page. */
const ONE = ${propertyName}Mother.build({ id: 'demo:3', ${Object.entries(
            page.base,
          )
            .map(([key, value]) => `${key}: '${value}'`)
            .join(', ')} });

`
        : ''
    }describe(${name}, () => {
  it('shows the newest', async () => {
    openPage({ ${seed}: [${newest}] });

    expect((await screen.findAllByText(${propertyName}Title(${newest}))).length).toBeGreaterThan(0);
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
    const fake = openPage({${isKept ? ` ${seed}: [ONE] ` : ''}}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(${propertyName}Title(${ONE}))).length).toBeGreaterThan(0);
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
