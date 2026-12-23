/** Pages that need no id: a home, a report, a bag. Figures on top, then what matters, then where to go on. */
import { arranged, hasView } from './arranged.mjs';
import { entityOf, viewOf } from './about.mjs';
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
  return [homePart(at), homeSpec(at)];
}

function homePart({ domain, page, name, call, counts, entity, link, links }) {
  const isCards = domain.access === 'anyone' || !hasView(entity, 'row');
  return component({
    name,
    doc: page.intro,
    before: `${
      Object.keys(page.base).length
        ? `const REQUEST: ListRequest = { filters: { ${Object.entries(page.base)
            .map(([key, value]) => `${key}: '${value}'`)
            .join(', ')} }, pageSize: 6 };`
        : 'const REQUEST: ListRequest = { pageSize: 6 };'
    }${
      counts.length
        ? `
const STATES = [
  ${counts.map(({ value, label }) => `{ status: '${value}', label: '${label}' }`).join(',\n  ')},
] as const;`
        : ''
    }${
      links.length
        ? `
const LINKS: readonly PageLink[] = [
  ${links.map((one) => `{ path: '${one.path}', label: ${JSON.stringify(titleOf(one))}, hint: ${JSON.stringify(one.intro)} }`).join(',\n  ')},
];`
        : ''
    }`,
    template: framed(
      page,
      `${headingOf(page)}
${
  domain.isOnShow
    ? ''
    : `<ds-stat-group divided>
  ${
    counts.length
      ? `@for (state of states; track state.status) {
    <ds-stat [label]="state.label | text" [value]="(counts[state.status]() ?? 0) | number" />
  }`
      : `<ds-stat [label]="'${entity.labelMany}' | text" [value]="(total() ?? 0) | number" />`
  }
</ds-stat-group>`
}
@if (${call}.hasValue()) {
  <h2>{{ 'The newest' | text }}</h2>
  @if (${call}.value().items.length) {
    ${
      isCards
        ? arranged(entity, 'grid', {
            items: `${call}.value().items`,
            label: "'The newest'",
            link,
            isEven: true,
          })
        : `<ul>
      @for (${entity.variable} of ${call}.value().items; track ${entity.variable}.id) {
        <li><entity-${entity.name}-${viewOf(entity.name, 'row')} [${entity.propertyName}]="${entity.variable}"${link ? ` [link]="'${link}/' + ${entity.variable}.id"` : ''} /></li>
      }
    </ul>`
    }
  } @else {
    <ds-empty-state icon="${entity.icon}" [level]="3" [heading]="'Nothing here yet' | text">
      <p>{{ 'What is new shows up here first.' | text }}</p>
    </ds-empty-state>
  }
} @else if (${call}.error()) {
  <core-error-message message="We couldn’t load this page" (retry)="${call}.reload()" />
} @else {
  <ds-loading-state like="${isCards ? 'card' : 'row'}" [count]="3" [label]="'Loading' | text" />
}
${page.notes
  .map(
    ({ heading, text }) =>
      `<section>\n  <h2>${said(heading)}</h2>\n  <p>${said(text)}</p>\n</section>`,
  )
  .join('\n')}
${links.length ? '<core-page-links [links]="links" />' : ''}`,
    ),
    styles: `h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.375rem / 1.3 var(--font-heading); }
ds-stat-group { display: block; margin-block-end: calc(var(--space) * 8); }
ul { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
section, core-page-links { display: block; margin-block-start: calc(var(--space) * 8); }
section h2 { margin-block-end: var(--space); font-size: 1.125rem; }
section p { max-inline-size: 65ch; margin: 0; color: var(--color-text-muted); }`,
    members: `  private readonly store = inject(${domain.storeName});
${page.configName === LANDING ? '  protected readonly market = inject(MarketStore).configuration;' : ''}
  protected readonly ${call} = this.store.${call}(() => REQUEST);
  ${counts.length || domain.isOnShow ? '' : `protected readonly total = computed(() => (this.${call}.hasValue() ? this.${call}.value().total : undefined));`}
${
  counts.length
    ? `  protected readonly counts = {
    ${counts.map(({ value }) => `'${value}': this.store.count({ status: '${value}' })`).join(',\n    ')},
  };
  protected readonly states = STATES;`
    : ''
}
${links.length ? '  protected readonly links = LINKS;' : ''}

  constructor() {
    ${describePage(domain, page)}
  }`,
    entity,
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
