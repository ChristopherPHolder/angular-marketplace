/** Pages that are the reason people come: the bag, comparing, and maps. */
import { component, spec } from './code.mjs';
import { HEADING_STYLES, describePage, framed, headingOf, titleOf } from './pages.mjs';

const COLUMNS = `.columns { display: grid; gap: calc(var(--space) * 8); }
@media (width >= 60rem) { .columns { grid-template-columns: minmax(0, 1fr) 22rem; } aside { position: sticky; inset-block-start: calc(var(--space) * 4); align-self: start; } }`;

export const SPECIAL_PAGES = {
  'purchase/bag/bag': bagParts,
  'discovery/compare/compare': compareParts,
  'search/map-search/search-on-a-map': mapSearchParts,
  'listing/location/listing-map': placeParts,
};

function bagParts({ domain, page }) {
  return [
    component({
      name: 'BagPage',
      doc: `The bag: ${page.intro}`,
      template: framed(
        page,
        `${headingOf(page)}
@if (listings.hasValue()) {
  @if (items().length) {
    <div class="columns">
      <purchase-bag-page-main-section [items]="items()" (changed)="store.changeQuantity($event.listingId, $event.quantity)" (asideForLater)="store.moveToLater($event)" />
      <aside><purchase-bag-page-figures [items]="items()" /></aside>
    </div>
  } @else {
    <ds-empty-state icon="bag" [heading]="'Your bag is empty' | text">
      <p>{{ 'What you add waits here until you are ready.' | text }}</p>
      <a dsButton coreMarketLink="search/results">{{ 'Have a look around' | text }}</a>
    </ds-empty-state>
  }
} @else if (listings.error()) {
  <core-error-message message="We couldn’t load your bag" (retry)="listings.reload()" />
} @else {
  <purchase-bag-page-skeleton />
}
@if (later.hasValue()) {
  <purchase-bag-page-related-section [listings]="later.value() ?? []" (back)="store.add($event)" />
}`,
      ),
      styles: `${HEADING_STYLES}\n${COLUMNS}`,
      members: `  protected readonly store = inject(BagStore);
  protected readonly listings = this.store.listings();
  protected readonly later = this.store.savedForLater();
  protected readonly items = computed(() =>
    bagItems(this.store.lines(), (this.listings.hasValue() ? this.listings.value() : undefined) ?? []),
  );

  constructor() {
    ${describePage(domain, page)}
  }`,
    }),
    component({
      name: 'BagPageMainSection',
      doc: 'One line for each thing, with how many of it.',
      template: `<ul>
  @for (item of items(); track item.listingId) {
    <li>
      <entity-listing-row [listing]="item.listing" [link]="'listing/details/' + item.listingId">
        <div slot="actions" class="actions">
          <ds-number-input
            [value]="item.quantity"
            (valueChange)="changed.emit({ listingId: item.listingId, quantity: $event ?? 1 })"
            [min]="1"
            [max]="item.listing.quantity || 1"
            [label]="'How many' | text"
            [decreaseLabel]="'One less' | text"
            [increaseLabel]="'One more' | text"
          />
          <button type="button" dsButton variant="ghost" size="small" (click)="asideForLater.emit(item.listingId)">{{ 'Keep for later' | text }}</button>
          <button type="button" dsButton variant="ghost" size="small" iconOnly [attr.aria-label]="'Take {title} out' | text: { title: item.listing.title }" (click)="changed.emit({ listingId: item.listingId, quantity: 0 })">
            <ds-icon name="trash" />
          </button>
        </div>
      </entity-listing-row>
    </li>
  }
</ul>`,
      styles: `ul { display: grid; gap: calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }`,
      members: `  readonly items = input.required<readonly BagItem[]>();
  readonly changed = output<BagLine>();
  readonly asideForLater = output<string>();`,
    }),
    component({
      name: 'BagPageFigures',
      doc: 'What it costs together, and the way to pay.',
      template: `<ds-card>
  <h2>{{ 'Your order' | text }}</h2>
  <dl>
    <dt>{{ '{count} things' | text: { count: count() } }}</dt>
    <dd>{{ total() | money }}</dd>
  </dl>
  <p>{{ 'Delivery is worked out in the next step.' | text }}</p>
  <a dsButton wide size="large" coreMarketLink="purchase/checkout">{{ 'Go to checkout' | text }}</a>
</ds-card>`,
      styles: `h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.25rem; }
dl { display: flex; justify-content: space-between; margin: 0; }
dd { margin: 0; font-weight: 700; font-size: 1.25rem; }
p { color: var(--color-text-muted); font-size: 0.875rem; }`,
      members: `  readonly items = input.required<readonly BagItem[]>();

  protected readonly total = computed(() => bagTotal(this.items()));
  protected readonly count = computed(() => this.items().reduce((sum, { quantity }) => sum + quantity, 0));`,
    }),
    component({
      name: 'BagPageRelatedSection',
      doc: 'What was put aside. Not there when nothing was.',
      template: `@if (listings().length) {
  <h2>{{ 'Kept for later' | text }}</h2>
  <ul>
    @for (listing of listings(); track listing.id) {
      <li>
        <entity-listing-row [listing]="listing" [link]="'listing/details/' + listing.id">
          <button slot="actions" type="button" dsButton variant="secondary" size="small" (click)="back.emit(listing.id)">{{ 'Back into the bag' | text }}</button>
        </entity-listing-row>
      </li>
    }
  </ul>
}`,
      styles: `h2 { margin: calc(var(--space) * 10) 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.375rem; }
ul { display: grid; gap: calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }`,
      members: `  readonly listings = input.required<readonly Listing[]>();
  readonly back = output<string>();`,
    }),
    component({
      name: 'BagPageSkeleton',
      doc: 'Two lines and a total, while the bag loads.',
      template: '<entity-listing-skeleton like="row" [count]="2" />',
      members: '',
    }),
    spec(
      'BagPage',
      `describe(BagPage, () => {
  it('invites to look around while it is empty', async () => {
    openPage();

    expect(await screen.findByText('Your bag is empty')).toBeInstanceOf(HTMLElement);
  });

  it('adds up what is in it', async () => {
    const store = openPage();

    store.add('demo:1', 2);

    expect(await screen.findByText('2 things')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('€40')).toBeInstanceOf(HTMLElement);
  });

  it('counts again when somebody wants one more', async () => {
    const store = openPage();
    store.add('demo:1');

    await userEvent.click(await screen.findByRole('button', { name: 'One more' }));

    expect(await screen.findByText('2 things')).toBeInstanceOf(HTMLElement);
  });

  it('takes something out', async () => {
    const store = openPage();
    store.add('demo:1');

    await userEvent.click(await screen.findByRole('button', { name: 'Take Small lamp out' }));

    expect(await screen.findByText('Your bag is empty')).toBeInstanceOf(HTMLElement);
  });

  it('puts something aside and back', async () => {
    const store = openPage();
    store.add('demo:1');

    await userEvent.click(await screen.findByRole('button', { name: 'Keep for later' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Back into the bag' }));

    expect(await screen.findByText('1 things')).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    const lamp = listingMother.build({
      id: 'demo:1',
      title: 'Small lamp',
      price: { amount: 20, currency: 'EUR' },
      quantity: 5,
    });
    TestBed.configureTestingModule({
      providers: [provideBagFakes({ listings: [lamp] }), provideBrowserStorageFake(), provideRouter([])],
    });
    TestBed.createComponent(BagPage);
    return TestBed.inject(BagStore);
  }
});
`,
      { from: { provideBrowserStorageFake: 'core/storage/testing' } },
    ),
  ];
}

function compareParts({ domain, page }) {
  return [
    component({
      name: 'ComparePage',
      doc: `Comparing: ${page.intro}`,
      template: framed(
        page,
        `${headingOf(page)}
@if (listings.hasValue()) {
  @if (listings.value()?.length) {
    <discovery-compare-page-figures [count]="listings.value()?.length ?? 0" [(onlyDifferences)]="onlyDifferences" (cleared)="store.clear()" />
    <discovery-compare-page-main-section [listings]="listings.value() ?? []" [onlyDifferences]="onlyDifferences()" (letGo)="store.remove($event)" />
  } @else {
    <ds-empty-state icon="copy" [heading]="'Nothing to compare yet' | text">
      <p>{{ 'Choose “Compare” on two things you like, and see them side by side.' | text }}</p>
      <a dsButton coreMarketLink="search/results">{{ 'Have a look around' | text }}</a>
    </ds-empty-state>
  }
} @else if (listings.error()) {
  <core-error-message message="We couldn’t load what you compare" (retry)="listings.reload()" />
} @else {
  <discovery-compare-page-skeleton />
}`,
      ),
      styles: HEADING_STYLES,
      members: `  protected readonly store = inject(CompareStore);
  protected readonly listings = this.store.list();
  protected readonly onlyDifferences = signal(false);

  constructor() {
    ${describePage(domain, page)}
  }`,
    }),
    component({
      name: 'ComparePageFigures',
      doc: 'How many there are, and whether to hide what is the same.',
      template: `<p role="status">{{ '{count} side by side' | text: { count: count() } }}</p>
<ds-switch [(checked)]="onlyDifferences" [label]="'Only what differs' | text" />
<button type="button" dsButton variant="ghost" size="small" (click)="cleared.emit()">{{ 'Start again' | text }}</button>`,
      styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 5); margin-block-end: calc(var(--space) * 4); }
p { margin: 0; color: var(--color-text-muted); }`,
      members: `  readonly count = input.required<number>();
  readonly onlyDifferences = model(false);
  readonly cleared = output<void>();`,
    }),
    component({
      name: 'ComparePageMainSection',
      doc: 'One column for each listing, one line for each thing to look at.',
      before: `interface Line {
  readonly label: string;
  readonly values: readonly string[];
}

/** \`fuelType\` reads as \`Fuel type\`. */
const inWords = (name: string) => {
  const words = name.replace(/([A-Z])/g, ' $1').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};
const said = (value: unknown): string => {
  if (value === undefined || value === null) return '–';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.map(said).join(', ');
  return typeof value === 'object' ? Object.values(value).join(' ') : String(value);
};`,
      template: `<ds-table-container [label]="'What you compare' | text">
  <table dsTable>
    <thead>
      <tr>
        <th scope="col"><span class="hidden">{{ 'What differs' | text }}</span></th>
        @for (listing of listings(); track listing.id) {
          <th scope="col">
            <entity-listing-tile [listing]="listing" [link]="'listing/details/' + listing.id" />
            <button type="button" dsButton variant="ghost" size="small" [attr.aria-label]="'Stop comparing {title}' | text: { title: listing.title }" (click)="letGo.emit(listing.id)">{{ 'Let go' | text }}</button>
          </th>
        }
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">{{ 'Price' | text }}</th>
        @for (listing of listings(); track listing.id) {
          <td>{{ listing.price | money }}</td>
        }
      </tr>
      @for (line of lines(); track line.label) {
        <tr>
          <th scope="row">{{ line.label | text }}</th>
          @for (value of line.values; track $index) {
            <td>{{ value | text }}</td>
          }
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
      styles: `thead th { min-inline-size: 12rem; vertical-align: top; white-space: normal; }
tbody th { position: sticky; inset-inline-start: 0; background: var(--color-surface); text-align: start; }
.hidden { position: absolute; clip-path: inset(50%); }`,
      members: `  readonly listings = input.required<readonly Listing[]>();
  readonly onlyDifferences = input(false);
  readonly letGo = output<string>();

  protected readonly lines = computed((): readonly Line[] => {
    const listings = this.listings();
    const names = new Set(listings.flatMap(({ attributes }) => Object.keys(attributes)));
    const all: readonly Line[] = [
      { label: 'Sold by', values: listings.map(({ sellerName }) => sellerName) },
      { label: 'Where', values: listings.map(({ location }) => location.city) },
      ...[...names].map((name) => ({
        label: inWords(name),
        values: listings.map(({ attributes }) => said(attributes[name])),
      })),
    ];
    return this.onlyDifferences() ? all.filter(({ values }) => new Set(values).size > 1) : all;
  });`,
    }),
    component({
      name: 'ComparePageSkeleton',
      doc: 'Columns to come.',
      template: '<entity-listing-skeleton like="card" [count]="3" />',
      members: '',
    }),
    spec(
      'ComparePage',
      `describe(ComparePage, () => {
  it('explains itself while there is nothing to compare', async () => {
    openPage();

    expect(await screen.findByText('Nothing to compare yet')).toBeInstanceOf(HTMLElement);
  });

  it('puts two side by side, line by line', async () => {
    const store = openPage();

    store.add('demo:1');
    store.add('demo:2');

    expect((await screen.findByRole('row', { name: /^Fuel type/ })).textContent).toMatch(/petrol.*electric/);
  });

  it('can hide what is the same', async () => {
    const store = openPage();
    store.add('demo:1');
    store.add('demo:2');
    await screen.findByRole('row', { name: /^Doors/ });

    await userEvent.click(screen.getByRole('switch', { name: 'Only what differs' }));

    await expect.poll(() => screen.queryByRole('row', { name: /^Doors/ })).toBeNull();
    expect(screen.getByRole('row', { name: /^Fuel type/ })).toBeInstanceOf(HTMLElement);
  });

  it('lets go of one', async () => {
    const store = openPage();
    store.add('demo:1');
    store.add('demo:2');

    await userEvent.click(await screen.findByRole('button', { name: 'Stop comparing Red one' }));

    expect(await screen.findByText('1 side by side')).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    const listings = [
      listingMother.build({ id: 'demo:1', title: 'Red one', attributes: { doors: 5, fuelType: 'petrol' } }),
      listingMother.build({ id: 'demo:2', title: 'Blue one', attributes: { doors: 5, fuelType: 'electric' } }),
    ];
    TestBed.configureTestingModule({
      providers: [provideCompareFakes({ listings }), provideBrowserStorageFake(), provideRouter([])],
    });
    TestBed.createComponent(ComparePage);
    return TestBed.inject(CompareStore);
  }
});
`,
      { from: { provideBrowserStorageFake: 'core/storage/testing' } },
    ),
  ];
}

function mapSearchParts({ domain, page }) {
  return [
    component({
      name: page.className,
      doc: `${titleOf(page)}: ${page.intro}`,
      before: `const textOf = (value: string | undefined) => value ?? '';`,
      template: framed(
        page,
        `${headingOf(page)}
@if (listings.hasValue()) {
  <p role="status">{{ '{count} in this part of the map' | text: { count: visible().length } }}</p>
  <div class="columns">
    <search-search-on-a-map-page-main-section [listings]="all()" [(selected)]="selected" (areaChange)="area.set($event)" />
    <search-search-on-a-map-page-related-section [listings]="visible()" [selected]="selected()" (chosen)="selected.set($event)" />
  </div>
} @else if (listings.error()) {
  <core-error-message message="We couldn’t load the map" (retry)="listings.reload()" />
} @else {
  <search-search-on-a-map-page-skeleton />
}`,
      ),
      styles: `${HEADING_STYLES}
.columns { display: grid; gap: calc(var(--space) * 5); }
@media (width >= 60rem) { .columns { grid-template-columns: minmax(0, 3fr) minmax(18rem, 2fr); } }`,
      members: `  private readonly store = inject(${domain.storeName});

  /** From the address: what somebody looks for. */
  readonly q = input('', { transform: textOf });

  protected readonly listings = this.store.list(() => ({ text: this.q(), pageSize: 100 }));
  protected readonly all = computed(() => this.listings.value()?.items ?? []);
  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly area = signal<Bounds | undefined>(undefined);
  /** What the part of the map somebody looks at has. */
  protected readonly visible = computed(() => {
    const area = this.area();
    if (!area) return this.all();
    return this.all().filter(({ location: { coordinates } }) => isWithin(coordinates, area));
  });

  constructor() {
    ${describePage(domain, page)}
  }`,
    }),
    component({
      name: `${page.className}MainSection`,
      doc: 'The map, with the price on every pin.',
      template: `<core-map [label]="'What there is, on a map' | text" [places]="places()" [(selected)]="selected" (areaChange)="areaChange.emit($event)" />`,
      styles: 'core-map { display: block; block-size: min(70vh, 40rem); }',
      members: `  private readonly market = inject(MarketStore);

  readonly listings = input.required<readonly Listing[]>();
  readonly selected = model<string | undefined>();
  readonly areaChange = output<Bounds>();

  protected readonly places = computed((): readonly MapPlace[] => {
    const { language } = this.market.configuration();
    return this.listings().map(({ id, title, price, location }) => ({
      id,
      label: title,
      coordinates: location.coordinates,
      text: formatMoney(price, language),
    }));
  });`,
    }),
    component({
      name: `${page.className}RelatedSection`,
      doc: 'The same as a list, for people who read rather than point.',
      template: `<ul>
  @for (listing of listings(); track listing.id) {
    <li [class.selected]="listing.id === selected()" (mouseenter)="chosen.emit(listing.id)" (focusin)="chosen.emit(listing.id)">
      <entity-listing-row [listing]="listing" [link]="'listing/details/' + listing.id" />
    </li>
  } @empty {
    <li><ds-empty-state icon="map" [heading]="'Nothing here' | text"><p>{{ 'Move the map, or zoom out a little.' | text }}</p></ds-empty-state></li>
  }
</ul>`,
      styles: `ul { display: grid; align-content: start; gap: calc(var(--space) * 3); max-block-size: min(70vh, 40rem); margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.selected { border-radius: var(--radius); outline: 2px solid var(--color-primary); outline-offset: -2px; }`,
      members: `  readonly listings = input.required<readonly Listing[]>();
  readonly selected = input<string>();
  readonly chosen = output<string>();`,
    }),
    component({
      name: `${page.className}Skeleton`,
      doc: 'A map to come.',
      template: `<ds-skeleton-group [label]="'Loading' | text"><ds-skeleton shape="block" height="30rem" /></ds-skeleton-group>`,
      members: '',
    }),
    spec(
      page.className,
      `describe(${page.className}, () => {
  it('shows everything on the map and beside it', async () => {
    openPage();

    expect(await screen.findByText('2 in this part of the map')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('link', { name: /Boat by the lake/ }).length).toBeGreaterThan(0);
  });

  it('says so when a search has no place on the map', async () => {
    openPage({ listings: [] });

    expect(await screen.findByText('Nothing here')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('2 in this part of the map')).toBeInstanceOf(HTMLElement);
  });

  const BOATS = [
    listingMother.build({ id: 'demo:1', title: 'Boat by the lake' }),
    listingMother.build({ id: 'demo:2', title: 'Boat by the sea' }),
  ];

  function openPage({ listings = BOATS, refusal }: { readonly listings?: readonly Listing[]; readonly refusal?: number } = {}) {
    TestBed.configureTestingModule({
      providers: [provide${domain.typeName}Fakes({ listings }), provideApiClientFake(), provideRouter([])],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(${page.className});
    return fake;
  }
});
`,
    ),
  ];
}

function placeParts({ domain, page }) {
  const name = page.className;
  return [
    component({
      name,
      doc: `${titleOf(page)}: ${page.intro}`,
      template: framed(
        page,
        `${headingOf(page)}
@if (listing.hasValue()) {
  @if (listing.value(); as shown) {
    <listing-listing-map-page-main-section [listing]="shown" />
    <listing-listing-map-page-figures [listing]="shown" />
  }
} @else if (listing.error()) {
  <core-error-message message="We couldn’t load the map" (retry)="listing.reload()" />
} @else if (listingId()) {
  <listing-listing-map-page-skeleton />
} @else {
  <ds-empty-state icon="map" [heading]="'Choose something first' | text">
    <p>{{ 'The map belongs to a listing. Open one, and follow the link to its map.' | text }}</p>
    <a dsButton coreMarketLink="search/results">{{ 'Have a look around' | text }}</a>
  </ds-empty-state>
}`,
        'context()',
      ),
      styles: HEADING_STYLES,
      members: `  private readonly query = toSignal(inject(ActivatedRoute).queryParams, { requireSync: true });
  /** From the address: \`?listingId=demo:12\`. */
  protected readonly listingId = computed((): string | undefined => this.query()['listingId']);

  protected readonly listing = inject(${domain.storeName}).listing(this.listingId);
  /** For the widgets around it. */
  protected readonly context = computed((): Readonly<Record<string, string>> => {
    const listingId = this.listingId();
    return listingId ? { listingId } : {};
  });

  constructor() {
    ${describePage(domain, page)}
  }`,
    }),
    component({
      name: `${name}MainSection`,
      doc: 'The part of town, not the door: a circle instead of a pin.',
      template: `<core-map [label]="'About where it is' | text" [places]="places()" [circle]="circle()" />`,
      styles: 'core-map { display: block; block-size: min(65vh, 36rem); }',
      members: `  readonly listing = input.required<Listing>();

  protected readonly places = computed((): readonly MapPlace[] => {
    const { id, title, location } = this.listing();
    return [{ id, label: title, coordinates: location.coordinates }];
  });
  protected readonly circle = computed(() => ({ center: this.listing().location.coordinates, radius: 800 }));`,
    }),
    component({
      name: `${name}Figures`,
      doc: 'The same in words.',
      template: `<h2>{{ listing().location.city }}, {{ listing().location.country }}</h2>
<p>{{ 'The circle shows the area. The exact address comes after you agree on a time.' | text }}</p>
<a dsButton variant="secondary" [coreMarketLink]="'listing/details/' + listing().id">{{ 'Back to the listing' | text }}</a>`,
      styles: `h2 { margin: calc(var(--space) * 5) 0 calc(var(--space) * 2); font-family: var(--font-heading); font-size: 1.25rem; }
p { color: var(--color-text-muted); }`,
      members: '  readonly listing = input.required<Listing>();',
    }),
    component({
      name: `${name}Skeleton`,
      doc: 'A map to come.',
      template: `<ds-skeleton-group [label]="'Loading' | text"><ds-skeleton shape="block" height="28rem" /></ds-skeleton-group>`,
      members: '',
    }),
    spec(
      name,
      `describe(${name}, () => {
  it('shows the part of town a listing is in', async () => {
    openPage('demo:1');

    expect(await screen.findByRole('heading', { name: /Harbour Town/ })).toBeInstanceOf(HTMLElement);
  });

  it('asks for a listing first', async () => {
    openPage(undefined);

    expect(await screen.findByText('Choose something first')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage('demo:1', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByRole('heading', { name: /Harbour Town/ })).toBeInstanceOf(HTMLElement);
  });

  function openPage(listingId: string | undefined, refusal?: number) {
    const listing = listingMother.build({
      id: 'demo:1',
      location: { city: 'Harbour Town', country: 'AT', coordinates: { latitude: 47.5, longitude: 9.7 } },
    });
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes({ listings: [listing] }),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParams: of({ listingId }) } },
      ],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(${name});
    return fake;
  }
});
`,
    ),
  ];
}
