/** Pages with many of the same: to browse as cards, to work through as a table, or to keep in order. */
import { pascal } from '../names.mjs';
import { detailPathFor } from './domain.mjs';
import { cellFor, columnsOf, optionReaders, optionsConstant, pictureOf, titleExpression } from './fields-view.mjs';
import { HEADING_STYLES, component, describePage, framed, headingOf, mayManage, spec, titleOf } from './pages.mjs';
import { many, nameMany } from './stores.mjs';
import { FINAL, VERBS } from './topics.mjs';
import { partsOf } from './ui.mjs';
import { rowsParts } from './page-rows.mjs';
import { entityOf } from './about.mjs';

const REMEMBERED = {
  'discovery/saved/favourites': { list: 'list', toggle: 'toggle' },
  'discovery/saved/saved-sellers': { list: 'savedSellers', toggle: 'toggleSeller' },
};

export function listParts({ domain, page }) {
  if (page.columns) return rowsParts({ domain, page });
  const entity = page.entity ? entityOf(page.entity) : domain.main;
  if (REMEMBERED[page.configName]) return rememberedParts({ domain, page, entity });
  const isMain = entity === domain.main;
  const isBrowsing = domain.access === 'anyone' && !['review', 'question', 'order', 'invoice', 'notification', 'bid', 'booking', 'quote'].includes(entity.name);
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
  at.selects = at.verbs.length > 0 || (isMain && !isBrowsing && domain.access === 'permission');
  at.filters = filtersOf(at);
  at.sorts = sortsOf(entity);
  return [
    pagePart(at),
    toolbarPart(at),
    ...(at.filters.length ? [filterBarPart(at)] : []),
    ...(isBrowsing ? [] : [itemPart(at)]),
    isBrowsing ? cardsPart(at) : tablePart(at),
    ...(at.selects ? [bulkPart(at)] : []),
    emptyPart(at),
    skeletonPart(at),
    specPart(at),
  ];
}

/** What a list can be narrowed down by, besides words. */
function filtersOf({ entity, page }) {
  const fields = [];
  if (entity.statuses.length && !page.base.status) {
    fields.push({ name: 'status', label: 'Status', kind: 'status' });
  }
  const choices = entity.fields.filter(({ kind, name }) => kind === 'choice' && !page.base[name] && name !== 'per');
  return [...fields, ...choices.slice(0, 2)].map((field) => ({
    ...field,
    constant: field.kind === 'status' ? `${optionsConstant(entity)}` : optionsConstant(entity, field),
  }));
}

function sortsOf(entity) {
  const can = entity.fields.filter(({ kind, optional, name }) => ['money', 'date', 'rating', 'number', 'percentage'].includes(kind) && !optional && name !== 'position');
  const standard = entity.sort;
  const wanted = [];
  const start = entity.fields.find(({ name }) => name === standard.replace('-', ''));
  const label = (field, isDown) => {
    if (field.kind === 'date') return isDown ? 'Newest first' : 'Oldest first';
    if (field.kind === 'money') return isDown ? 'Most expensive first' : 'Cheapest first';
    if (field.kind === 'text') return isDown ? 'From Z to A' : 'From A to Z';
    return isDown ? `${field.label}: highest first` : `${field.label}: lowest first`;
  };
  if (start) {
    wanted.push([standard, label(start, standard.startsWith('-'))]);
    const other = standard.startsWith('-') ? standard.slice(1) : `-${standard}`;
    if (start.kind !== 'text') wanted.push([other, label(start, other.startsWith('-'))]);
  }
  for (const field of can) {
    if (wanted.length >= 5 || field === start) continue;
    const down = field.kind !== 'money' ? `-${field.name}` : field.name;
    const said = label(field, down.startsWith('-'));
    if (!wanted.some(([, known]) => known === said)) wanted.push([down, said]);
  }
  return wanted;
}

function pagePart(at) {
  const { domain, page, entity, name, call, filters, selects, isBrowsing, verbs, link, sorts } = at;
  const { typeName: Type } = entity;
  const base = Object.entries(page.base);
  const queries = filters.map(
    ({ name: field, label }) => `  readonly ${field} = input('', { transform: textOf });`,
  );
  const listTag = isBrowsing ? 'cards' : 'table';
  const pages = `<ds-pagination
        [pageCount]="pageCount()"
        [page]="p()"
        (pageChange)="show({ p: $event })"
        [label]="'Pages' | text"
        [previousLabel]="'Previous page' | text"
        [nextLabel]="'Next page' | text"
        [pageLabel]="'Page' | text"
      />`;
  const prefix = tag(at);
  return component({
    name,
    doc: `${titleOf(page)}: ${page.intro}\nWhat somebody looks for is in the address, so it can be shared and found again.`,
    before: `const PAGE_SIZE = ${isBrowsing ? 24 : 20};
${base.length ? `/** What this page is about. Filters only narrow it down further. */\nconst ALWAYS = { ${base.map(([key, value]) => `${key}: '${value}'`).join(', ')} };` : ''}

const textOf = (value: string | undefined) => value ?? '';
/** Anything that isn't a page is the first one. */
const pageOf = (value: string | undefined) => Math.max(1, Math.floor(Number(value)) || 1);${
      filters.length
        ? `
const withoutEmpty = (filters: object): Record<string, string> =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value));`
        : ''
    }`,
    template: framed(
      page,
      `${headingOf(page)}
<${prefix}-toolbar
  [query]="q()"
  [sort]="sort()"
  [total]="shown()?.total"
  (queryChange)="show({ q: $event })"
  (sortChange)="show({ sort: $event })"
/>
${
  filters.length
    ? `<${prefix}-filter-bar [filters]="filters()" (filtersChange)="show($event)" />`
    : ''
}
@if (${call}.hasValue()) {
  @if (shown()?.items; as items) {
    @if (items.length) {
      ${
        selects
          ? `@if (chosen().size) {
        <${prefix}-bulk-actions [chosen]="chosenOnes()" [busy]="busy()" ${verbs.length ? '(moved)="moveAll($event)" ' : ''}(removed)="removeAll()" (cleared)="chosen.set(NOTHING)" />
      }
      @if (problem()) {
        <ds-alert tone="danger">{{ 'That didn’t work for all of them. Try again in a moment.' | text }}</ds-alert>
      }`
          : ''
      }
      <${prefix}-${listTag} [items]="items"${selects ? ' [(chosen)]="chosen"' : ''}${isBrowsing ? '' : ' [sort]="sort()" (sortChange)="show({ sort: $event })"'} />
      ${pages}
    } @else {
      <${prefix}-empty [isNarrowed]="isNarrowed()" (cleared)="clear()" />
    }
  }
} @else if (${call}.error()) {
  <core-error-message message="We couldn’t load this list" (retry)="${call}.reload()" />
} @else {
  <${prefix}-skeleton />
}`,
    ),
    styles: `${HEADING_STYLES}
ds-pagination { display: block; margin-block-start: calc(var(--space) * 6); }`,
    members: `  private readonly store = inject(${domain.storeName});
  private readonly router = inject(Router);
${mayManage(domain) && selects ? mayManage(domain) : ''}

  /** From the address: the words, the order, the page as p, and the filters. */
  readonly q = input('', { transform: textOf });
  readonly sort = input('${sorts[0][0]}', { transform: (value: string | undefined) => value || '${sorts[0][0]}' });
  readonly p = input(1, { transform: pageOf });
${queries.join('\n')}

  ${filters.length ? `protected readonly filters = computed(() => ({ ${filters.map(({ name: one }) => `${one}: this.${one}()`).join(', ')} }));` : ''}
  private readonly request = computed(
    (): ListRequest => ({
      text: this.q(),
      sort: this.sort(),
      page: this.p(),
      pageSize: PAGE_SIZE,
      filters: ${
        filters.length
          ? `{ ${base.length ? '...ALWAYS, ' : ''}...withoutEmpty(this.filters()) }`
          : base.length
            ? 'ALWAYS'
            : '{}'
      },
    }),
  );
  protected readonly ${call} = this.store.${call}(this.request);
  /** Nothing while it loads, or when that failed. */
  protected readonly shown = computed(() => (this.${call}.hasValue() ? this.${call}.value() : undefined));
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil((this.shown()?.total ?? 0) / PAGE_SIZE)));
  protected readonly isNarrowed = computed(() => Boolean(this.q()${filters.map(({ name: one }) => ` || this.${one}()`).join('')}));
${
  selects
    ? `
  protected readonly NOTHING = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() => this.shown()?.items.filter(({ id }) => this.chosen().has(id)) ?? []);
  protected readonly busy = signal(false);
  protected readonly problem = signal(false);`
    : ''
}

  constructor() {
    ${describePage(domain, page)}
  }

  /** Changes the address. A new question starts at the first page. */
  protected show(changes: Readonly<Record<string, string | number>>): void {
    void this.router.navigate([], {
      queryParams: Object.fromEntries(
        Object.entries({ p: undefined, ...changes }).map(([name, value]) => [name, value || undefined]),
      ),
      queryParamsHandling: 'merge',
    });
  }

  protected clear(): void {
    this.show({ q: ''${filters.map(({ name: one }) => `, ${one}: ''`).join('')} });
  }
${
  selects
    ? `${
        verbs.length
          ? `
  protected moveAll(status: ${Type}Status): Promise<void> {
    const possible = this.chosenOnes().filter((one) => this.store.steps(one).includes(status));
    return this.work(() => Promise.all(possible.map((one) => this.store.move(one, status))));
  }
`
          : ''
      }
  protected removeAll(): Promise<void> {
    return this.work(() => this.store.remove(this.chosen()));
  }

  private async work(does: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    this.problem.set(false);
    try {
      await does();
      this.chosen.set(NOTHING_SELECTED);
    } catch {
      this.problem.set(true);
    } finally {
      this.busy.set(false);
    }
  }`
    : ''
}`,
  });
}

export const tag = ({ domain, name }) =>
  `${domain.areaName}-${name.replace(/([a-z\d])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()}`;

const toolbarPart = ({ name, entity, sorts }) =>
  component({
    name: `${name}Toolbar`,
    doc: `Search, order, and how many there are.`,
    before: `const ORDERS: readonly SelectOption[] = [
  ${sorts.map(([value, label]) => `{ value: '${value}', label: '${label}' }`).join(',\n  ')},
];`,
    template: `<form role="search" (submit)="$event.preventDefault(); queryChange.emit(words())">
  <ds-search-field
    [value]="words()"
    (valueChange)="words.set($event); $event || queryChange.emit('')"
    [label]="'Search in ${nameMany(entity).replaceAll("'", '’')}' | text"
    [placeholder]="'Search in ${nameMany(entity).replaceAll("'", '’')}' | text"
    [clearLabel]="'Clear' | text"
  />
</form>
<p role="status">
  @if (total(); as count) {
    {{ '{count} found' | text: { count } }}
  }
</p>
<select dsSelect [attr.aria-label]="'Order' | text" [value]="sort()" (valueChange)="sortChange.emit($event)">
  @for (order of orders; track order.value) {
    <option [value]="order.value">{{ order.label | text }}</option>
  }
</select>`,
    styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 4); }
form { flex: 1 1 18rem; }
p { margin: 0; color: var(--color-text-muted); font-size: 0.875rem; }
select { flex: 0 1 14rem; }`,
    members: `  readonly query = input('');
  readonly sort = input('');
  readonly total = input<number>();
  readonly queryChange = output<string>();
  readonly sortChange = output<string>();

  protected readonly orders = ORDERS;
  /** What is typed, until somebody presses enter. */
  protected readonly words = linkedSignal(() => this.query());`,
  });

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
    before: `/** What was chosen, by the name it has in the address. Empty means anything. */
export interface ${name}Filters {
  ${filters.map(({ name: one }) => `readonly ${one}: string;`).join('\n  ')}
}`,
    template: `<form [interactionApplyingFilters]="filters()" #draft="interactionApplyingFilters" (applied)="filtersChange.emit({ ...$event })">
  ${own}
  ${selects
    .map(
      (field) => `<select dsSelect [attr.aria-label]="${`'${field.label}'`} | text" [value]="draft.draft().${field.name}" (valueChange)="draft.change({ ${field.name}: $event })">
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
    members: `  readonly filters = input.required<${name}Filters>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
${selects.map((field) => `\n  protected readonly ${field.name}Options = ${field.constant};`).join('')}
`,
  });
}

export const kebabOf = (name) =>
  name.replace(/([a-z\d])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase();

const itemPart = ({ name, entity, link }) => {
  const { typeName: Type, variable } = entity;
  const picture = pictureOf(entity, `${variable}()`);
  const subtitle = entity.fields.find(({ nameField }) => nameField) ?? entity.fields.find(({ kind, name: one }) => kind === 'text' && !entity.title.includes(one));
  return component({
    name: `${name}Item`,
    doc: `What tells one of the ${nameMany(entity)} from the others: the first cell of its row.`,
    template: `${picture ? `<ds-image [src]="${picture}" alt="" />` : `<span class="mark"><ds-icon name="${entity.icon}" [size]="20" /></span>`}
<div>
  ${link ? `<a [coreMarketLink]="'${link}/' + ${variable}().id">{{ title() }}</a>` : '<strong>{{ title() }}</strong>'}
  ${subtitle ? `<small>{{ ${variable}().${subtitle.nameField ?? subtitle.name} }}</small>` : ''}
</div>`,
    styles: `:host { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: calc(var(--space) * 3); text-align: start; }
ds-image, .mark { inline-size: 3rem; aspect-ratio: 1; border-radius: var(--radius); overflow: hidden; }
.mark { display: grid; place-content: center; background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }
a, strong { color: inherit; font-weight: 600; }
small { display: block; color: var(--color-text-muted); }`,
    members: `  readonly ${variable} = input.required<${Type}>();

  protected readonly title = computed(() => ${entity.propertyName}Title(this.${variable}()));`,
  });
};

function tablePart(at) {
  const { name, entity, selects } = at;
  const { typeName: Type, variable } = entity;
  const columns = columnsOf(entity);
  const prefix = tag(at);
  const sortable = ({ kind }) => ['money', 'date', 'rating', 'number', 'percentage'].includes(kind);
  return component({
    name: `${name}Table`,
    doc: 'One row for each. Where there is little room, every row becomes a card.',
    template: `<ds-table-container [label]="'${titleOf(at.page).replaceAll("'", '’')}' | text">
  <table dsTable stacked [sort]="tableSort()" (sortChange)="sortBy($event)">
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
              ? `<td><ds-checkbox [checked]="chosen().has(${variable}.id)" [label]="titleOf(${variable})" (checkedChange)="choose(${variable}.id)" /></td>`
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
  /** \`total\` for the lowest first, \`-total\` for the highest. */
  readonly sort = input('');
  readonly sortChange = output<string>();
  ${selects ? 'readonly chosen = model<Selection>(NOTHING_SELECTED);' : ''}

  protected readonly tableSort = computed((): TableSort => ({
    column: this.sort().replace('-', ''),
    direction: this.sort().startsWith('-') ? 'descending' : 'ascending',
  }));
${
  selects
    ? `  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() => selectionState(this.chosen(), this.ids()));
  protected readonly titleOf = ${entity.propertyName}Title;`
    : ''
}
${optionReaders(entity, columns)}

  protected sortBy(sort: TableSort | undefined): void {
    this.sortChange.emit(sort ? \`\${sort.direction === 'descending' ? '-' : ''}\${sort.column}\` : '');
  }
${
  selects
    ? `
  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }`
    : ''
}`,
    from: { TableSort: 'design-system/table' },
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

function bulkPart({ name, entity, verbs, domain }) {
  const { typeName: Type } = entity;
  return component({
    name: `${name}BulkActions`,
    doc: 'What can be done with everything that is chosen. Stays in sight while scrolling.',
    before: verbs.length
      ? `const STEPS: readonly { readonly status: ${Type}Status; readonly label: string }[] = [
  ${verbs.map((status) => `{ status: '${status}', label: '${VERBS[status]}' }`).join(',\n  ')},
];`
      : '',
    template: `<strong role="status">{{ '{count} chosen' | text: { count: chosen().length } }}</strong>
${
  verbs.length
    ? `@for (step of steps(); track step.status) {
  <button type="button" dsButton size="small" variant="secondary" [disabled]="busy()" (click)="moved.emit(step.status)">
    {{ step.label | text }} ({{ step.count }})
  </button>
}`
    : ''
}
@if (isAsking()) {
  <button type="button" dsButton size="small" variant="danger" [disabled]="busy()" (click)="isAsking.set(false); removed.emit()">
    {{ 'Really remove them' | text }}
  </button>
} @else {
  <button type="button" dsButton size="small" variant="ghost" interactionConfirming [disabled]="busy()" (asked)="isAsking.set(true)" (confirmed)="removed.emit()">
    {{ 'Remove' | text }}
  </button>
}
<button type="button" dsButton size="small" variant="ghost" (click)="cleared.emit()">
  {{ 'Choose none' | text }}
</button>`,
    styles: `:host { position: sticky; inset-block-start: calc(var(--space) * 2); z-index: 1; display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 3); padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); }
strong { margin-inline-end: auto; }`,
    members: `  readonly chosen = input.required<readonly ${Type}[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  ${verbs.length ? `readonly moved = output<${Type}Status>();` : ''}
  readonly removed = output();
  readonly cleared = output();

  protected readonly isAsking = signal(false);
${
  verbs.length
    ? `  /** Only steps at least one of them can take, with how many that are. */
  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter((one) => can${Type}Become(one, step.status) && one.status !== step.status).length,
    })).filter(({ count }) => count > 0),
  );`
    : ''
}`,
  });
}

const EMPTY_HINTS = {
  listing: 'As soon as something is there, you find it here.',
  order: 'Your first order will show up here.',
};

const emptyPart = ({ name, entity, domain, page }) =>
  component({
    name: `${name}Empty`,
    doc: 'Says why there is nothing, and what to do about it.',
    template: `@if (isNarrowed()) {
  <ds-empty-state icon="search" [heading]="'Nothing fits' | text">
    <p>{{ 'Try fewer words, or take away a filter.' | text }}</p>
    <button type="button" dsButton variant="secondary" (click)="cleared.emit()">
      {{ 'Show everything' | text }}
    </button>
  </ds-empty-state>
} @else {
  <ds-empty-state icon="${entity.icon}" [heading]="'No ${nameMany(entity).replaceAll("'", '’')} yet' | text">
    <p>{{ '${(EMPTY_HINTS[entity.name] ?? `New ${nameMany(entity)} show up here by themselves.`).replaceAll("'", '’')}' | text }}</p>
  </ds-empty-state>
}`,
    members: `  /** Whether words or filters are to blame. */
  readonly isNarrowed = input(false, { transform: booleanAttribute });
  readonly cleared = output();`,
  });

const skeletonPart = ({ name, isBrowsing, entity }) =>
  component({
    name: `${name}Skeleton`,
    doc: 'Keeps the place free while the list loads.',
    template: `<entity-${entity.name}-skeleton like="${isBrowsing ? 'card' : 'row'}" [count]="${isBrowsing ? 8 : 6}" />`,
    members: '',
  });

function specPart(at) {
  const { name, domain, page, entity, filters, selects, isBrowsing, call, verbs, isMain } = at;
  const { typeName: Type, propertyName } = entity;
  const manyName = pascal(entity.plural);
  const seed = many(entity);
  const base = Object.entries(page.base).map(([key, value]) => `${key}: '${value}'`).join(', ');
  const titleField = entity.fields.find((field) => field.name === titleExpression(entity));
  const searchable = titleField && !titleField.system ? titleField : undefined;
  const titled = (value) => (titleField ? `${titleField.name}: '${value}'` : '');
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
    const starts = entity.statuses.find(({ value, next = [] }) => next.some((one) => verbs.includes(one)) && (!page.base.status || page.base.status === value));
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
  const at = { domain, page, entity, name, isBrowsing: true };
  return [
    component({
      name,
      doc: `${titleOf(page)}: ${page.intro}`,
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
  <${prefix}-skeleton />
}`,
      ),
      styles: HEADING_STYLES,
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
          <ds-icon name="heart" filled [size]="16" />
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
    skeletonPart(at),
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
