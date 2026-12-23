/** Lists that come from the search engine: what somebody looked for, narrowed down by what the market's catalog asks. */
import { entityOf } from './about.mjs';
import { arranged } from './arranged.mjs';
import { component, describePage, headingOf, spec } from './pages.mjs';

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
  const isSearch = !always;
  return [
    component({
      name,
      doc: page.intro,
      before: ORDERS,
      providers: always
        ? `provideSearch({ always: { ${always} } })`
        : 'provideSearch()',
      template: `<core-page-layout page="${page.configName}">
  <ng-template coreSlot="summary">
    ${
      isSearch
        ? `<core-page-heading [heading]="search.query().text ? ('Results for “{what}”' | text: { what: search.query().text }) : 'Everything there is'" />`
        : headingOf(page)
    }
  </ng-template>
  <ng-template coreSlot="filters" use="default">
    <core-search-filters [filters]="filters()" (filtersChange)="show($event)" />
  </ng-template>
  <ng-template coreSlot="main" use="default">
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
        <core-search-counts [facets]="result.facets" [filters]="filters()" (filtersChange)="show($event)" />
        <div class="results" [attr.aria-busy]="search.isLoading()">
          ${arranged(entityOf('listing'), 'grid', { items: 'result.items', label: "'What we found'", link: 'listing/details' })}
        </div>
        <core-list-pages [count]="search.pages()" [page]="search.query().page" (pageChange)="search.goToPage($event)" />
      } @else {
        <core-list-empty icon="search" heading="Nothing here yet" [isNarrowed]="isNarrowed()" (cleared)="clear()" />
      }
    } @else {
      <ds-loading-state like="card" [count]="8" [label]="'Loading' | text" />
    }
  </ng-template>
</core-page-layout>`,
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
