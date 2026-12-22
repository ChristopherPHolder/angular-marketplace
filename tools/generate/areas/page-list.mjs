/** Pages with many of the same: to browse as cards, to work through as a table, or to keep in order. */
import { pascal } from '../names.mjs';
import { detailPathFor } from './domain.mjs';
import {
  cellFor,
  columnsOf,
  aroundCell,
  optionConstants,
  optionsConstant,
  pictureOf,
  tellingOf,
  titleExpression,
  wordsCell,
} from './fields-view.mjs';
import {
  component,
  describePage,
  framed,
  headingOf,
  mayManage,
  spec,
  titleOf,
} from './pages.mjs';
import { many, nameMany } from './stores.mjs';
import { VERBS } from './topics.mjs';
import { partsOf } from './ui.mjs';
import { rowsParts } from './page-rows.mjs';
import { SEARCHED, searchedParts } from './page-search.mjs';
import { entityOf } from './about.mjs';

const REMEMBERED = {
  'discovery/saved/favourites': { list: 'list', toggle: 'toggle' },
  'discovery/saved/saved-sellers': {
    list: 'savedSellers',
    toggle: 'toggleSeller',
  },
};

export function listParts({ domain, page }) {
  if (page.columns) return rowsParts({ domain, page });
  const entity = page.entity ? entityOf(page.entity) : domain.main;
  if (SEARCHED[page.configName]) return searchedParts({ domain, page });
  if (REMEMBERED[page.configName])
    return rememberedParts({ domain, page, entity });
  const isMain = entity === domain.main;
  const isBrowsing =
    domain.access === 'anyone' &&
    ![
      'review',
      'question',
      'order',
      'invoice',
      'notification',
      'bid',
      'booking',
      'quote',
    ].includes(entity.name);
  const at = {
    domain,
    page,
    entity,
    isMain,
    name: page.className,
    call: isMain ? 'list' : many(entity),
    /** Things to do with several at once. */
    verbs: isMain && !isBrowsing ? domain.verbs : [],
    isBrowsing,
    link: detailPathFor(domain, entity),
  };
  at.selects =
    at.verbs.length > 0 ||
    (isMain && !isBrowsing && domain.access === 'permission');
  at.filters = filtersOf(at);
  at.sorts = sortsOf(entity);
  return [
    pagePart(at),
    ...(at.filters.length ? [filterBarPart(at)] : []),
    ...(isBrowsing ? [] : [itemPart(at)]),
    isBrowsing ? cardsPart(at) : tablePart(at),
    ...(at.verbs.length ? [bulkPart(at)] : []),
    specPart(at),
  ];
}

/** What a list can be narrowed down by, besides words. */
function filtersOf({ entity, page, isBrowsing }) {
  const fields = [];
  // Visitors only ever get what is public, so there is nothing to choose.
  if (entity.statuses.length && !page.base.status && !isBrowsing) {
    fields.push({ name: 'status', label: 'Status', kind: 'status' });
  }
  const choices = entity.fields.filter(
    ({ kind, name }) => kind === 'choice' && !page.base[name] && name !== 'per',
  );
  return [...fields, ...choices.slice(0, 2)].map((field) => ({
    ...field,
    constant:
      field.kind === 'status'
        ? `${optionsConstant(entity)}`
        : optionsConstant(entity, field),
  }));
}

function sortsOf(entity) {
  const can = entity.fields.filter(
    ({ kind, optional, name }) =>
      ['money', 'date', 'rating', 'number', 'percentage'].includes(kind) &&
      !optional &&
      name !== 'position',
  );
  const standard = entity.sort;
  const wanted = [];
  const start = entity.fields.find(
    ({ name }) => name === standard.replace('-', ''),
  );
  const label = (field, isDown) => {
    if (field.kind === 'date') return isDown ? 'Newest first' : 'Oldest first';
    if (field.kind === 'money')
      return isDown ? 'Most expensive first' : 'Cheapest first';
    if (field.kind === 'text') return isDown ? 'From Z to A' : 'From A to Z';
    return isDown
      ? `${field.label}: highest first`
      : `${field.label}: lowest first`;
  };
  if (start) {
    wanted.push([standard, label(start, standard.startsWith('-'))]);
    const other = standard.startsWith('-') ? standard.slice(1) : `-${standard}`;
    if (start.kind !== 'text')
      wanted.push([other, label(start, other.startsWith('-'))]);
  }
  for (const field of can) {
    if (wanted.length >= 5 || field === start) continue;
    const down = field.kind !== 'money' ? `-${field.name}` : field.name;
    const said = label(field, down.startsWith('-'));
    if (!wanted.some(([, known]) => known === said)) wanted.push([down, said]);
  }
  return wanted;
}

/** `'` would end a text in a template. */
export const typographic = (words) => words.replaceAll("'", '’');

function pagePart(at) {
  const {
    domain,
    page,
    entity,
    name,
    call,
    filters,
    selects,
    isBrowsing,
    verbs,
    sorts,
  } = at;
  const { typeName: Type } = entity;
  const base = Object.entries(page.base);
  const listTag = isBrowsing ? 'cards' : 'table';
  const prefix = tag(at);
  const settings = [
    `sort: '${sorts[0][0]}'`,
    filters.length &&
      `filters: [${filters.map(({ name: one }) => `'${one}'`).join(', ')}]`,
    base.length &&
      `always: { ${base.map(([key, value]) => `${key}: '${value}'`).join(', ')} }`,
    isBrowsing && 'pageSize: 24',
  ].filter(Boolean);
  return component({
    name,
    doc: page.intro,
    before: `const ORDERS: readonly ListOrder[] = [
  ${sorts.map(([value, label]) => `{ value: '${value}', label: '${label}' }`).join(',\n  ')},
];`,
    template: framed(
      page,
      `${headingOf(page)}
<core-list-toolbar
  searchLabel="Search in ${typographic(nameMany(entity))}"
  [orders]="orders"
  [text]="address.text()"
  [sort]="address.sort()"
  [total]="${call}.hasValue() ? ${call}.value().total : undefined"
  (textChange)="address.show({ text: $event })"
  (sortChange)="address.show({ sort: $event })"
/>
${filters.length ? `<${prefix}-filter-bar [filters]="address.filters()" (filtersChange)="address.show($event)" />` : ''}
@if (${call}.hasValue()) {
  @let found = ${call}.value();
  @if (found.items.length) {
    ${
      selects
        ? `@if (chosen().size) {
      ${
        verbs.length
          ? `<${prefix}-bulk-actions [chosen]="chosenOnes()" [busy]="work.isBusy()" (moved)="moveAll($event)" (removed)="removeAll()" (cleared)="chosen.set(nothing)" />`
          : `<core-bulk-actions [count]="chosen().size" [busy]="work.isBusy()" (removed)="removeAll()" (cleared)="chosen.set(nothing)" />`
      }
    }
    @if (work.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }`
        : ''
    }
    <${prefix}-${listTag} [items]="found.items"${selects ? ' [(chosen)]="chosen"' : ''}${isBrowsing ? '' : ' [sort]="address.sort()" (sortChange)="address.show({ sort: $event })"'} />
    <core-list-pages [count]="address.pageCount(found.total)" [page]="address.page()" (pageChange)="address.show({ page: $event })" />
  } @else {
    <core-list-empty icon="${entity.icon}" heading="No ${typographic(nameMany(entity))} yet" hint="${typographic(EMPTY_HINTS[entity.name] ?? `New ${nameMany(entity)} show up here by themselves.`)}" [isNarrowed]="address.isNarrowed()" (cleared)="address.clear()" />
  }
} @else if (${call}.error()) {
  <core-error-message message="We couldn’t load the ${typographic(nameMany(entity))}" (retry)="${call}.reload()" />
} @else {
  <entity-${entity.name}-skeleton like="${isBrowsing ? 'card' : 'row'}" [count]="${isBrowsing ? 8 : 6}" />
}`,
    ),

    members: `  private readonly store = inject(${domain.storeName});
${mayManage(domain) && selects ? mayManage(domain) : ''}
  protected readonly address = injectListAddress({ ${settings.join(', ')} });
  protected readonly ${call} = this.store.${call}(this.address.request);
  protected readonly orders = ORDERS;
${
  selects
    ? `
  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
${
  verbs.length
    ? `  protected readonly chosenOnes = computed(() =>
    this.${call}.hasValue() ? this.${call}.value().items.filter(({ id }) => this.chosen().has(id)) : [],
  );`
    : ''
}
  protected readonly work = new Attempt('That didn’t work for all of them. Try again in a moment.');`
    : ''
}

  constructor() {
    ${describePage(domain, page)}
  }
${
  selects
    ? `${
        verbs.length
          ? `
  protected async moveAll(status: ${Type}Status): Promise<void> {
    const possible = this.chosenOnes().filter((one) => this.store.steps(one).includes(status));
    const isDone = await this.work.run(() => Promise.all(possible.map((one) => this.store.move(one, status))));
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }
`
          : ''
      }
  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen()))) this.chosen.set(NOTHING_SELECTED);
  }`
    : ''
}`,
  });
}

export const tag = ({ domain, name }) =>
  `${domain.areaName}-${name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()}`;

function filterBarPart({ name, filters, domain, isMain }) {
  const parts = partsOf(domain);
  const usesOwn = isMain && filters[0].kind === 'status' && parts.filter;
  const selects = usesOwn ? filters.slice(1) : filters;
  const prefix = domain.areaName;
  const own = usesOwn
    ? `<${prefix}-${kebabOf(parts.filter)} [value]="draft.draft().status" (valueChange)="draft.change({ status: $event })" />`
    : '';
  return component({
    name: `${name}FilterBar`,
    doc: 'Narrows the list down. When it applies is up to the market.',
    template: `<form [interactionApplyingFilters]="filters()" #draft="interactionApplyingFilters" (applied)="filtersChange.emit({ ...$event })">
  ${own}
  ${selects
    .map(
      (
        field,
      ) => `<select dsSelect [attr.aria-label]="${`'${field.label}'`} | text" [value]="draft.draft().${field.name}" (valueChange)="draft.change({ ${field.name}: $event })">
    <option value="">{{ '${field.label}: any' | text }}</option>
    @for (option of ${field.name}Options; track option.value) {
      <option [value]="option.value">{{ option.label | text }}</option>
    }
  </select>`,
    )
    .join('\n  ')}
  @if (draft.needsButton() && draft.hasChanges()) {
    <button type="submit" dsButton size="small">{{ 'Show these' | text }}</button>
  }
</form>`,
    styles: `form { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 5); }
select { flex: 0 1 12rem; }`,
    members: `  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters = input.required<Readonly<Record<${filters.map(({ name: one }) => `'${one}'`).join(' | ')}, string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
${selects.map((field) => `\n  protected readonly ${field.name}Options = ${field.constant};`).join('')}
`,
  });
}

export const kebabOf = (name) =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

/** The first cell of a row: enough to know which one it is without opening it. */
const itemPart = ({ name, domain, entity, link }) => {
  const { typeName: Type, variable, propertyName } = entity;
  const picture = pictureOf(entity, `${variable}()`);
  const { around, words } = tellingOf(entity, domain);
  return component({
    name: `${name}Item`,
    doc: `Tells one of the ${nameMany(entity)} from the others${words ? ', and what it says' : ''}.`,
    template: `${picture ? `<ds-image [src]="${picture}" alt="" />` : `<span class="mark"><ds-icon name="${entity.icon}" [size]="20" /></span>`}
<div>
  ${link ? `<a class="title" [coreMarketLink]="'${link}/' + ${variable}().id">{{ ${variable}() | ${propertyName}Title }}</a>` : `<strong>{{ ${variable}() | ${propertyName}Title }}</strong>`}
  ${around.length ? `<small>\n    ${around.map((field) => aroundCell(field, `${variable}()`)).join('\n    ')}\n  </small>` : ''}
  ${words ? wordsCell(words, `${variable}()`) : ''}
</div>`,
    styles: `:host { display: grid; grid-template-columns: auto 1fr; align-items: start; gap: calc(var(--space) * 3); text-align: start; }
ds-image, .mark { inline-size: 3rem; aspect-ratio: 1; border-radius: var(--radius); overflow: hidden; }
.mark { display: grid; place-content: center; background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }
.title, strong { color: inherit; font-weight: 600; }
small { display: flex; flex-wrap: wrap; column-gap: calc(var(--space) * 3); color: var(--color-text-muted); }
small a { color: inherit; }
p { display: -webkit-box; max-inline-size: 60ch; margin: var(--space) 0 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.none { color: var(--color-text-muted); font-style: italic; }`,
    members: `  readonly ${variable} = input.required<${Type}>();`,
  });
};

function tablePart(at) {
  const { name, entity, selects } = at;
  const { typeName: Type, variable, propertyName } = entity;
  const columns = columnsOf(entity);
  const prefix = tag(at);
  const sortable = ({ kind }) =>
    ['money', 'date', 'rating', 'number', 'percentage'].includes(kind);
  return component({
    name: `${name}Table`,
    doc: 'One row for each. Where there is little room, every row becomes a card.',
    template: `<ds-table-container [label]="'${titleOf(at.page).replaceAll("'", '’')}' | text">
  <table dsTable stacked [(coreSortedBy)]="sort">
    <thead>
      <tr>
        ${
          selects
            ? `<th scope="col">
          <ds-checkbox [checked]="state() === 'all'" [indeterminate]="state() === 'some'" [label]="'Choose all on this page' | text" (checkedChange)="chooseAll()" />
        </th>`
            : ''
        }
        <th scope="col">{{ '${entity.label}' | text }}</th>
        ${columns
          .map((field) =>
            sortable(field)
              ? `<th dsSortHeader="${field.name}"${field.kind === 'date' ? '' : ' data-numeric'}>{{ '${field.label}' | text }}</th>`
              : `<th scope="col">{{ '${field.label}' | text }}</th>`,
          )
          .join('\n        ')}
      </tr>
    </thead>
    <tbody>
      @for (${variable} of items(); track ${variable}.id) {
        <tr>
          ${
            selects
              ? `<td><ds-checkbox [checked]="chosen().has(${variable}.id)" [label]="${variable} | ${propertyName}Title" (checkedChange)="choose(${variable}.id)" /></td>`
              : ''
          }
          <th scope="row"><${prefix}-item [${variable}]="${variable}" /></th>
          ${columns
            .map(
              (field) =>
                `<td [attr.data-label]="'${field.label}' | text"${sortable(field) && field.kind !== 'date' ? ' data-numeric' : ''}>${cellFor(entity, field, variable)}</td>`,
            )
            .join('\n          ')}
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
    styles: `:host { display: block; }
th[scope='row'] { font-weight: inherit; }${selects ? '\nds-checkbox { display: inline-flex; }' : ''}`,
    members: `  readonly items = input.required<readonly ${Type}[]>();
  /** Lowest first, or highest first with \`-\` before the name. */
  readonly sort = model('');
${optionConstants(entity, columns)}
${
  selects
    ? `  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() => selectionState(this.chosen(), this.ids()));

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }`
    : ''
}`,
  });
}

function cardsPart({ name, entity, link }) {
  const { typeName: Type, variable, propertyName } = entity;
  return component({
    name: `${name}Cards`,
    doc: `The ${nameMany(entity)} beside each other, as many as fit.`,
    template: `<ul>
  @for (${variable} of items(); track ${variable}.id) {
    <li>
      <entity-${entity.name}-card [${propertyName}]="${variable}"${link ? ` [link]="'${link}/' + ${variable}.id"` : ''} />
    </li>
  }
</ul>`,
    styles: `ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: calc(var(--space) * 5); margin: 0; padding: 0; list-style: none; }`,
    members: `  readonly items = input.required<readonly ${Type}[]>();`,
  });
}

function bulkPart({ name, entity, verbs }) {
  const { typeName: Type } = entity;
  return component({
    name: `${name}BulkActions`,
    doc: 'Offers only the steps at least one of the chosen ones can take, with how many that are.',
    before: `const STEPS: readonly { readonly value: ${Type}Status; readonly label: string }[] = [
  ${verbs.map((status) => `{ value: '${status}', label: '${VERBS[status]}' }`).join(',\n  ')},
];`,
    template: `<core-bulk-actions [count]="chosen().length" [steps]="steps()" [busy]="busy()" (moved)="moved.emit($event)" (removed)="removed.emit()" (cleared)="cleared.emit()" />`,
    styles: ':host { display: contents; }',
    members: `  readonly chosen = input.required<readonly ${Type}[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<${Type}Status>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter((one) => one.status !== step.value && can${Type}Become(one, step.value)).length,
    })).filter(({ count }) => count > 0),
  );`,
  });
}

const EMPTY_HINTS = {
  listing: 'As soon as something is there, you find it here.',
  order: 'Your first order will show up here.',
};

function specPart(at) {
  const {
    name,
    domain,
    page,
    entity,
    filters,
    selects,
    isBrowsing,
    call,
    verbs,
    isMain,
  } = at;
  const { typeName: Type, propertyName } = entity;
  const manyName = pascal(entity.plural);
  const seed = many(entity);
  const base = Object.entries(page.base)
    .map(([key, value]) => `${key}: '${value}'`)
    .join(', ');
  const titleField = entity.fields.find(
    (field) => field.name === titleExpression(entity),
  );
  const searchable = titleField && !titleField.system ? titleField : undefined;
  const titled = (value) =>
    titleField ? `${titleField.name}: '${value}'` : '';
  const named = Boolean(titleField);
  const show = isBrowsing || !at.link ? 'findAllByText' : 'findAllByText';
  const tests = [];
  const allTitles = `${propertyName}Title`;
  tests.push(`it('shows what there is', async () => {
    const ${seed} = ${propertyName}Mother.list(3, { ${base} });
    await openPage({ ${seed} });

    expect(await screen.findByRole('heading', { level: 1, name: ${JSON.stringify(titleOf(page).replaceAll("'", '’'))} })).toBeInstanceOf(HTMLElement);
    expect((await screen.${show}(${allTitles}(${seed}[0]))).length).toBeGreaterThan(0);
  });`);
  if (searchable && named) {
    tests.push(`it('finds by words, and keeps them in the address', async () => {
    await openPage({
      ${seed}: [
        ${propertyName}Mother.build({ id: 'demo:1', ${titled('Lantern')}${base ? `, ${base}` : ''} }),
        ${propertyName}Mother.build({ id: 'demo:2', ${titled('Compass')}${base ? `, ${base}` : ''} }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });`);
  }
  tests.push(`it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ ${seed}: ${propertyName}Mother.list(2, { ${base} }) }, '?q=xyzzy');

    await userEvent.click(await screen.findByRole('button', { name: 'Show everything' }));

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });`);
  tests.push(`it('can be tried again when it fails', async () => {
    const ${seed} = ${propertyName}Mother.list(1, { ${base} });
    await openPage({ ${seed} }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(${Type}RepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect((await screen.${show}(${allTitles}(${seed}[0]))).length).toBeGreaterThan(0);
  });`);
  if (selects) {
    const starts = entity.statuses.find(
      ({ value, next = [] }) =>
        next.some((one) => verbs.includes(one)) &&
        (!page.base.status || page.base.status === value),
    );
    const verb = starts?.next.find((one) => verbs.includes(one));
    if (verb) {
      tests.push(`it('does the same with several at once', async () => {
    await openPage({ ${seed}: ${propertyName}Mother.list(2, { ${[base.replace(/status: '[^']*'(, )?/, ''), `status: '${starts.value}'`].filter(Boolean).join(', ')} }) });

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Choose all on this page' }));
    await userEvent.click(await screen.findByRole('button', { name: '${VERBS[verb]} (2)' }));

    await expect
      .poll(() => TestBed.inject(${Type}RepositoryFake).get${manyName}().map(({ status }) => status))
      .toEqual(['${verb}', '${verb}']);
  });`);
    } else {
      tests.push(`it('removes what was chosen, after asking', async () => {
    await openPage({ ${seed}: ${propertyName}Mother.list(2, { ${base} }) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(await screen.findByRole('button', { name: 'Remove' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Really remove them' }));

    await expect.poll(() => TestBed.inject(${Type}RepositoryFake).get${manyName}().length).toBe(1);
  });`);
    }
  }
  const status = filters.find(({ kind }) => kind === 'status');
  if (status) {
    const [one, other] = entity.statuses;
    tests.push(`it('starts with the filters from the address', async () => {
    const [first, second] = ${propertyName}Mother.list(2${base ? `, { ${base} }` : ''});
    await openPage(
      { ${seed}: [{ ...first, status: '${one.value}' }, { ...second, status: '${other.value}' }] },
      '?status=${other.value}',
    );

    expect((await screen.${show}(${allTitles}(second))).length).toBeGreaterThan(0);
    expect(screen.queryAllByText(${allTitles}(first))).toEqual([]);
  });`);
  }
  return spec(
    name,
    `describe(${name}, () => {
  ${tests.join('\n\n  ')}

  async function openPage(seed: ${domain.typeName}Seed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes(seed),
        ${needsApi(domain) ? 'provideApiClientFake(),' : ''}
        provideRouter([{ path: 'page', component: ${name} }], withComponentInputBinding()),
      ],
    });
    TestBed.inject(${Type}RepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(\`/page\${query}\`);
  }
});
`,
  );
}

import { hasApiAround } from './stores.mjs';
export const needsApi = (domain) => hasApiAround(domain);

/** Lists somebody put together themselves, remembered in the browser. */
function rememberedParts({ domain, page, entity }) {
  const { list, toggle } = REMEMBERED[page.configName];
  const { typeName: Type, variable, propertyName } = entity;
  const name = page.className;
  const link = detailPathFor(domain, entity);
  const prefix = tag({ domain, name });
  return [
    component({
      name,
      doc: page.intro,
      template: framed(
        page,
        `${headingOf(page)}
@if (items.hasValue()) {
  @if (shown(); as all) {
    @if (items.value()?.length) {
      <${prefix}-toolbar [count]="all.length" [(words)]="words" />
      <${prefix}-cards [items]="all" (letGo)="store.${toggle}($event)" />
    } @else {
      <ds-empty-state icon="heart" [heading]="'Nothing saved yet' | text">
        <p>{{ 'Press the heart on anything you like, and it waits for you here.' | text }}</p>
        <a dsButton coreMarketLink="search/results">{{ 'Have a look around' | text }}</a>
      </ds-empty-state>
    }
  }
} @else if (items.error()) {
  <core-error-message message="We couldn’t load what you saved" (retry)="items.reload()" />
} @else {
  <entity-${entity.name}-skeleton like="card" [count]="8" />
}`,
      ),

      members: `  protected readonly store = inject(${domain.storeName});
  protected readonly items = this.store.${list}();
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return (this.items.value() ?? []).filter((one) => ${propertyName}Title(one).toLowerCase().includes(words));
  });

  constructor() {
    ${describePage(domain, page)}
  }`,
    }),
    component({
      name: `${name}Toolbar`,
      doc: 'Finds something again in a long list.',
      template: `<ds-search-field [(value)]="words" [label]="'Search in what you saved' | text" [placeholder]="'Search in what you saved' | text" [clearLabel]="'Clear' | text" />
<p role="status">{{ '{count} saved' | text: { count: count() } }}</p>`,
      styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 4); margin-block-end: calc(var(--space) * 5); }
ds-search-field { flex: 0 1 24rem; }
p { margin: 0; color: var(--color-text-muted); }`,
      members: `  readonly count = input.required<number>();
  readonly words = model('');`,
    }),
    component({
      name: `${name}Cards`,
      doc: 'Everything that was saved, with the newest first.',
      template: `<ul>
  @for (${variable} of items(); track ${variable}.id) {
    <li>
      <entity-${entity.name}-card [${propertyName}]="${variable}"${link ? ` [link]="'${link}/' + ${variable}.id"` : ''}>
        <button slot="actions" type="button" dsButton size="small" variant="ghost" (click)="letGo.emit(${variable}.id)">
          <ds-icon name="heart" [filled]="true" [size]="16" />
          {{ 'Let go' | text }}
        </button>
      </entity-${entity.name}-card>
    </li>
  }
</ul>`,
      styles: `ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: calc(var(--space) * 5); margin: 0; padding: 0; list-style: none; }`,
      members: `  readonly items = input.required<readonly ${Type}[]>();
  readonly letGo = output<string>();`,
    }),
    spec(
      name,
      `describe(${name}, () => {
  it('starts with a hint', async () => {
    openPage();

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(HTMLElement);
  });

  it('shows what was saved, and lets go of it', async () => {
    const store = openPage();
    store.${toggle}('demo:2');
    const title = ${propertyName}Title(${propertyName}Mother.list(5)[1]);
    expect((await screen.findAllByText(title)).length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole('button', { name: 'Let go' }));

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(HTMLElement);
  });

  it('finds one again by its name', async () => {
    const store = openPage();
    store.${toggle}('demo:1');
    store.${toggle}('demo:2');
    const [first, second] = ${propertyName}Mother.list(5).map(${propertyName}Title);
    await screen.findAllByText(first);

    await userEvent.type(await screen.findByRole('searchbox'), second);

    await expect.poll(() => screen.queryAllByText(first)).toEqual([]);
    expect(screen.getAllByText(second).length).toBeGreaterThan(0);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provide${domain.typeName}Fakes(), provideBrowserStorageFake(), provideRouter([])],
    });
    TestBed.createComponent(${name});
    return TestBed.inject(${domain.storeName});
  }
});
`,
      { from: { provideBrowserStorageFake: 'core/storage/testing' } },
    ),
  ];
}
