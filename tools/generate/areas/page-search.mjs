/** Lists that come from the search engine: what somebody looked for, narrowed down by what the market's catalog asks. */
import { gridOf } from './grids.mjs';
import { component, describePage, framed, headingOf, spec } from './pages.mjs';

/** Which pages these are, and what they always ask for. */
export const SEARCHED = {
  'search/results/results': { always: '' },
  'discovery/deals/deals': { always: 'previousPrice: { min: 0 }' },
};

const ORDERS = `const ORDERS: readonly ListOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];`;

export function searchedParts({ domain, page }) {
  const { always } = SEARCHED[page.configName];
  const name = page.className;
  const prefix = `${domain.areaName}-${page.slug}-page`;
  const isSearch = !always;
  return [
    component({
      name,
      doc: page.intro,
      before: ORDERS,
      providers: `provideSearch(() => ({ path: \`markets/\${inject(MarketStore).configuration().market}/search\`${always ? `, always: { ${always} }` : ''} }))`,
      template: framed(
        page,
        `${
          isSearch
            ? `<core-page-heading [heading]="search.query().text ? ('Results for “{what}”' | text: { what: search.query().text }) : 'Everything there is'" />`
            : headingOf(page)
        }
<div class="search">
  <${prefix}-filters [filters]="filters()" (filtersChange)="show($event)" />
  <div class="found">
    <core-list-toolbar
      searchLabel="Search in listings"
      [orders]="orders"
      [text]="search.query().text"
      [sort]="search.query().sort"
      [total]="search.result()?.total"
      (textChange)="search.search($event)"
      (sortChange)="search.sortBy($event)"
    />
    @if (search.error()) {
      <core-error-message message="We couldn’t search just now" (retry)="search.reload()" />
    } @else if (search.result(); as result) {
      @if (result.items.length) {
        <${prefix}-counts [facets]="result.facets" [filters]="filters()" (filtersChange)="show($event)" />
        <${prefix}-cards [items]="result.items" [attr.aria-busy]="search.isLoading()" />
        <core-list-pages [count]="search.pages()" [page]="search.query().page" (pageChange)="search.goToPage($event)" />
      } @else {
        <core-list-empty icon="search" heading="Nothing here yet" [isNarrowed]="isNarrowed()" (cleared)="clear()" />
      }
    } @else {
      <entity-listing-skeleton like="card" [count]="8" />
    }
  </div>
</div>`,
      ),
      styles: `.search { display: grid; gap: calc(var(--space) * 6); container-type: inline-size; }
.found { min-inline-size: 0; }
@media (width >= 60rem) { .search { grid-template-columns: 17rem minmax(0, 1fr); align-items: start; } }`,
      members: `  protected readonly search = injectSearch<Listing>();
  protected readonly orders = ORDERS;
  protected readonly filters = computed(() => this.search.query().filters);
  protected readonly isNarrowed = computed(
    () => Boolean(this.search.query().text) || Object.keys(this.filters()).length > 0,
  );

  constructor() {
    ${describePage(domain, page)}
  }

  protected show(filters: FilterValues): void {
    void this.search.filter(filters);
  }

  protected async clear(): Promise<void> {
    await this.search.search('');
    this.show({});
  }`,
    }),
    component({
      name: `${name}Filters`,
      doc: 'What the catalog of the market lets people choose by. Folded away where there is little room.',
      template: `<button type="button" dsButton variant="secondary" class="toggle" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
  <ds-icon name="filter" />
  {{ 'Filters' | text }}
  @if (count()) {
    <ds-badge tone="primary" variant="solid">{{ count() }}</ds-badge>
  }
</button>
<form [class.open]="isOpen()" [interactionApplyingFilters]="filters()" #draft="interactionApplyingFilters" (applied)="filtersChange.emit($event)">
  @if (types().length > 1) {
    <ds-form-field [label]="'What' | text">
      <select dsSelect [options]="types()" [placeholder]="'Everything' | text" [value]="typeOf(draft.draft())" (valueChange)="draft.change(ofType($event, draft.draft()))"></select>
    </ds-form-field>
  }
  <fieldset>
    <legend>{{ 'Price' | text }}</legend>
    <input dsInput type="number" inputmode="decimal" [attr.aria-label]="'Lowest price' | text" [placeholder]="'From' | text" [value]="'' + (priceOf(draft.draft()).min ?? '')" (valueChange)="draft.change(withPrice(draft.draft(), { min: $event }))" />
    <input dsInput type="number" inputmode="decimal" [attr.aria-label]="'Highest price' | text" [placeholder]="'To' | text" [value]="'' + (priceOf(draft.draft()).max ?? '')" (valueChange)="draft.change(withPrice(draft.draft(), { max: $event }))" />
  </fieldset>
  @if (catalog()[typeOf(draft.draft())]; as type) {
    <core-attribute-filters [type]="type" [values]="draft.draft()" (valuesChange)="draft.change(withCleared(draft.draft(), $event))" />
  }
  <div class="buttons">
    @if (draft.needsButton() && draft.hasChanges()) {
      <button type="submit" dsButton>{{ 'Show these' | text }}</button>
    }
    @if (count()) {
      <button type="button" dsButton variant="ghost" (click)="filtersChange.emit({})">{{ 'Clear all' | text }}</button>
    }
  </div>
</form>`,
      styles: `form { display: none; gap: calc(var(--space) * 5); margin-block-start: calc(var(--space) * 4); }
form.open { display: grid; }
fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--space) * 2); min-inline-size: 0; margin: 0; padding: 0; border: 0; }
legend { padding: 0; margin-block-end: calc(var(--space) * 2); font-weight: 600; }
.buttons { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
@media (width >= 60rem) { .toggle { display: none; } form { display: grid; margin: 0; } }`,
      members: `  readonly filters = input.required<FilterValues>();
  readonly filtersChange = output<FilterValues>();

  private readonly market = inject(MarketStore);
  protected readonly catalog = computed(() => this.market.configuration().catalog);
  protected readonly types = computed(() =>
    Object.entries(this.catalog()).map(([value, { label }]) => ({ value, label })),
  );
  protected readonly isOpen = signal(false);
  protected readonly count = computed(() => Object.values(this.filters()).filter(isFilterSet).length);

  /** The one somebody chose, or the only one there is. */
  protected typeOf({ type }: FilterValues): string {
    if (Array.isArray(type)) return String(type[0] ?? '');
    return this.types().length === 1 ? this.types()[0].value : '';
  }

  /** Another type has other attributes, so only the price stays. */
  protected ofType(type: string, filters: FilterValues): FilterValues {
    const { price = [] } = filters;
    return this.withCleared(filters, { price, type: type ? [type] : [] });
  }

  protected priceOf({ price }: FilterValues): RangeFilter {
    return typeof price === 'object' && !Array.isArray(price) ? (price as RangeFilter) : {};
  }

  protected withPrice(filters: FilterValues, typed: { readonly min?: string; readonly max?: string }): FilterValues {
    const limits = Object.entries(typed).map(([end, value]) => [end, value ? Number(value) : undefined]);
    return { price: { ...this.priceOf(filters), ...Object.fromEntries(limits) } };
  }

  /** What isn’t chosen any more has to be said, or it would stay. */
  protected withCleared(before: FilterValues, after: FilterValues): FilterValues {
    const gone = Object.keys(before).filter((name) => !(name in after));
    return { ...after, ...Object.fromEntries(gone.map((name) => [name, []])) };
  }`,
    }),
    component({
      name: `${name}Counts`,
      doc: 'What most of the results are, and how many: one press narrows them down.',
      template: `<ds-chip-group scrolling [label]="'Narrow it down' | text">
  @for (option of options(); track option.name + option.value) {
    <ds-chip selectable [selected]="option.isChosen" (selectedChange)="toggle(option)">
      @if (option.attribute; as attribute) {
        <core-field surface="table-cell" [attribute]="attribute" [value]="option.value" />
      } @else {
        {{ option.label | text }}
      }
      <small>{{ option.count | number }}</small>
    </ds-chip>
  }
</ds-chip-group>`,
      styles: `:host { display: block; margin-block-end: calc(var(--space) * 5); }
small { color: var(--color-text-muted); }`,
      before: `const MOST = 8;

interface CountedOption {
  readonly name: string;
  readonly value: string;
  readonly count: number;
  readonly isChosen: boolean;
  readonly label: string;
  /** What the catalog says about it. Countries and languages are codes, and only their field knows the name. */
  readonly attribute?: AttributeDefinition;
}`,
      members: `  readonly facets = input.required<readonly Facet[]>();
  readonly filters = input.required<FilterValues>();
  readonly filtersChange = output<FilterValues>();

  private readonly catalog = inject(MarketStore).configuration().catalog;

  protected readonly options = computed(() =>
    this.facets()
      .flatMap(({ name, options }) =>
        options.map(({ value, count }): CountedOption => ({
          name,
          value,
          count,
          isChosen: this.chosenIn(name).includes(value),
          label: name === 'type' ? (this.catalog[value]?.label ?? value) : value,
          attribute: this.attributeOf(name),
        })),
      )
      .filter(({ count, isChosen }) => count > 0 || isChosen)
      .sort((one, other) => other.count - one.count)
      .slice(0, MOST),
  );

  protected toggle({ name, value, isChosen }: CountedOption): void {
    const chosen = this.chosenIn(name);
    this.filtersChange.emit({
      ...this.filters(),
      [name]: isChosen ? chosen.filter((one) => one !== value) : [...chosen, value],
    });
  }

  private attributeOf(name: string): AttributeDefinition | undefined {
    return Object.values(this.catalog)
      .flatMap(({ attributes }) => attributes)
      .find((attribute) => attribute.name === name);
  }

  private chosenIn(name: string): readonly string[] {
    const chosen = this.filters()[name];
    return Array.isArray(chosen) ? (chosen as readonly string[]) : [];
  }`,
    }),
    component({
      name: `${name}Cards`,
      doc: 'The listings beside each other, as many as fit.',
      template: `<ul>
  @for (listing of items(); track listing.id) {
    <li><entity-listing-minimal-card [listing]="listing" [link]="'listing/details/' + listing.id" /></li>
  }
</ul>`,
      styles: `:host { display: block; margin-block-end: calc(var(--space) * 6); }
${gridOf({ name: 'listing' })}`,
      members: '  readonly items = input.required<readonly Listing[]>();',
    }),
    spec(
      name,
      `const listings = [
  listingMother.build({ id: 'demo:1', title: 'Harbour loft', type: 'apartment', previousPrice: { amount: 1500, currency: 'EUR' }, attributes: createApartmentValues({ heating: 'Gas', rooms: 2 }) }),
  listingMother.build({ id: 'demo:2', title: 'Garden room', type: 'apartment', previousPrice: { amount: 900, currency: 'EUR' }, attributes: createApartmentValues({ heating: 'Heat pump', rooms: 5 }) }),
];

describe(${name}, () => {
  it('shows what was found, and how many', async () => {
    await openPage();

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('2 found')).toBeInstanceOf(HTMLElement);
  });

  it('starts with the words from the address', async () => {
    await openPage('?q=garden');

    expect(await screen.findByText('Garden room')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Harbour loft')).toBeNull();
  });

  it('narrows down by what the catalog asks', async () => {
    await openPage();
    await screen.findByText('Harbour loft');

    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Heat pump' }));

    await expect.poll(() => screen.queryByText('Harbour loft')).toBeNull();
    expect(await screen.findByText('Garden room')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(Router).url).toContain('f.heating');
  });

  it('counts what most of them are, by name', async () => {
    const api = await openPage();

    expect((await screen.findByRole('group', { name: 'Narrow it down' })).textContent).toContain('Gas');
    expect(screen.getByRole('button', { name: 'Apartment 2' })).toBeInstanceOf(HTMLElement);
    expect(api.reads.at(-1)?.path).toBe('markets/wheels/search');
  });

  it('shows everything again after nothing fits', async () => {
    await openPage('?q=xyzzy');

    await userEvent.click(await screen.findByRole('button', { name: 'Show everything' }));

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const api = await openPage('', true);
    const again = await screen.findByRole('button', { name: 'Try again' });

    answer(api);
    await userEvent.click(again);

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
  });

  async function openPage(query = '', isDown = false) {
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes({ listings: [] }),
        provideApiClientFake(),
        provideFieldRegistryFake(),
        provideRouter([{ path: 'page', component: ${name} }], withComponentInputBinding()),
      ],
    });
    useMarket({ market: 'wheels', catalog: { apartment } });
    const api = TestBed.inject(ApiClientFake);
    if (isDown) api.fail('GET', 'markets/wheels/search', 503);
    else answer(api);
    await RouterTestingHarness.create(\`/page\${query}\`);
    return api;
  }

  function answer(api: ApiClientFake): void {
    const search = answerSearch(
      listings.map((listing) => ({ ...listing, heating: listing.attributes['heating'] })),
      { facets: ['heating', 'type'] },
    );
    api.onGet('markets/wheels/search', search);
  }
});
`,
      { from: { apartment: 'core/catalog/testing' } },
    ),
  ];
}
