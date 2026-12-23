/** Ways to look at what a search found. They share the search of the page they are on. */
import { entityOf } from '../../about.mjs';
import { arranged, isArrangement } from '../../arranged.mjs';
import { arrange } from '../../looks.mjs';
import { number, text } from '../../options.mjs';
import { injectStore, seedOf } from '../../families/about.mjs';
import { tableLook, viewOf } from '../../families/collection.mjs';
import { MUTED, PLAIN_LIST } from '../../families/dress.mjs';

const LISTING_PAGE = "'listing/details/' + listing.id";
const HOST = ':host { display: block; container-type: inline-size; }';

const FIXTURES = `const listings = [
  listingMother.build({ id: 'demo:1', title: 'Harbour loft', categoryName: 'Homes', sellerId: 'demo:4', sellerName: 'Studio Orrin', price: { amount: 80, currency: 'EUR' }, endsAt: '2026-03-12T10:00:00Z' }),
  listingMother.build({ id: 'demo:2', title: 'Blue tandem', categoryName: 'Bikes', sellerId: 'demo:5', sellerName: 'Harbour Supply', price: { amount: 420, currency: 'EUR' }, endsAt: '2026-03-14T10:00:00Z' }),
  listingMother.build({ id: 'demo:3', title: 'Garden room', categoryName: 'Homes', sellerId: 'demo:4', sellerName: 'Studio Orrin', price: { amount: 950, currency: 'EUR' }, endsAt: '2026-03-14T12:00:00Z' }),
];`;

/** What a widget with search results needs, whichever way it shows them. */
export function searching(at, { shows = 'search.result()?.items ?? []' } = {}) {
  return {
    providers: 'provideSharedSearch()',
    resources: [
      {
        name: 'search',
        call: 'injectSearch<Listing>()',
        has: '!search.error() && search.result()',
        failed: 'We couldn’t search just now',
        isEmpty: '!search.result()?.items?.length',
        empty: 'Nothing fits what you are looking for',
      },
    ],
    inputs: [{ name: 'listings', type: 'readonly Listing[]', value: shows }],
    styles: `${HOST}
.found { margin: 0 0 calc(var(--space) * 3); ${MUTED} }`,
    skeleton: 'grid',
    mount: {
      seed: seedOf(at, '{}'),
      fixtures: FIXTURES,
      providers: ['provideApiClientFake()'],
      arrange: `const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', answerSearch(listings, { pageSize: 2 }));`,
      returns: 'api',
    },
    proof: { text: "'Harbour loft'" },
    testing: [
      `${at.domain}/testing`,
      'entities/listing/testing',
      'core/search/testing',
    ],
  };
}

const COUNT = `<p class="found" role="status">{{ '{count} found' | text: { count: search.result()?.total ?? 0 } }}</p>`;
const PAGES = `<core-list-pages [count]="search.pages()" [page]="search.query().page" (pageChange)="search.goToPage($event)" />`;
/** One page after the other, the way the market chose. */
const MORE = `<button type="button" class="more" dsButton variant="secondary" interactionLoadingMore #more="interactionLoadingMore" [loading]="search.isLoading()" [hasMore]="search.query().page < search.pages()" (loadMore)="search.showMore()">
  {{ 'Show more' | text }}
</button>
@if (more.choice() === 'pages') {
  ${PAGES}
}`;

const growing = (at) => {
  const base = searching(at, { shows: 'search.shown().items' });
  return {
    ...base,
    above: COUNT,
    below: MORE,
    styles: `${base.styles}
.more:not([hidden]) { display: flex; margin: calc(var(--space) * 6) auto 0; }`,
  };
};

const retried = (
  at,
) => `  it('can be tried again when the search failed', async () => {
    const api = mount${at.name}();
    api.fail('GET', 'markets/wheels/search', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('markets/wheels/search', answerSearch(listings));
    await userEvent.click(again);

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(0);
  });`;
const hidden = (
  at,
) => `  it('leaves the page to “no results” when nothing fits', async () => {
    const api = mount${at.name}();
    api.onGet('markets/wheels/search', createSearchResult([]));

    const words = await screen.findByText('Nothing fits what you are looking for');
    await expect.poll(() => words.closest('[hidden]')).toBeInstanceOf(HTMLElement);
  });`;
const more = (at) => `  it('adds the next ones below', async () => {
    mount${at.name}();
    await screen.findAllByText(/Blue tandem/);
    expect(screen.queryByText(/Garden room/)).toBeNull();

    await userEvent.click(await screen.findByRole('button', { name: 'Show more' }));

    expect((await screen.findAllByText(/Garden room/)).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Blue tandem/).length).toBeGreaterThan(0);
  });`;
const counted = (
  at,
) => `  it('says how many there are, not only how many it shows', async () => {
    mount${at.name}();

    expect(await screen.findByText('3 found')).toBeInstanceOf(HTMLElement);
  });`;

/** Designs that are one of the usual looks, with a card that fits it. */
const drawn = (at, looks) =>
  Object.fromEntries(
    Object.entries(looks).map(
      ([design, { look = design, view, doc, group }]) => [
        design,
        look === 'table'
          ? tableLook(at, entityOf('listing'), 'listings', "'What we found'")
          : isArrangement(look)
            ? {
                isArrangement: true,
                template: arranged(entityOf('listing'), look, {
                  items: 'listings()',
                  label: "'What we found'",
                  link: 'listing/details',
                  view,
                }),
              }
            : {
                ...arrange(look, {
                  items: 'listings',
                  ownCells: true,
                  pairs: true,
                  track: 'item.id',
                  type: 'Listing',
                  label: "'What we found'",
                  group,
                  cell: (kind) =>
                    viewOf(at, entityOf('listing'), kind, { view }),
                }),
                ...(doc && { doc }),
              },
      ],
    ),
  );

/** Results as lines. */
export function resultList(at) {
  return {
    ...growing(at),
    doc: 'What a search found, line by line, to read and compare.',
    options: [],
    skeleton: 'list',
    designs: drawn(at, {
      rows: { view: 'horizontal-card' },
      'detailed rows': { view: 'detailed-card' },
      table: {},
    }),
    tests: [counted(at), more(at), hidden(at), retried(at)],
  };
}

/** Results as pictures beside each other. */
export function resultGrid(at) {
  return {
    ...growing(at),
    doc: 'What a search found, as pictures beside each other.',
    options: [],
    designs: drawn(at, {
      'small tiles': { view: 'minimal-card' },
      'large tiles': { view: 'card' },
      masonry: { view: 'minimal-card' },
    }),
    proof: { text: '/Harbour loft/' },
    tests: [counted(at), more(at), hidden(at), retried(at)],
  };
}

/** Results to look through rather than to read. */
export function resultGallery(at) {
  const base = growing(at);
  return {
    ...base,
    doc: 'What a search found, for people who decide with their eyes.',
    options: [],
    skeleton: 'picture',
    designs: drawn(at, {
      'swipe deck': { view: 'overlay-card' },
      wall: { view: 'overlay-card' },
    }),
    proof: { text: '/Harbour loft/' },
    tests: [
      counted(at),
      hidden(at),
      retried(at),
      `  it('shows the next one in the deck', async () => {
    mountResultGallery();
    await screen.findAllByText(/Harbour loft/);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect((await screen.findAllByText(/Blue tandem/)).length).toBeGreaterThan(0);
  });`,
    ],
  };
}

/** Results where they are. */
export function resultMap(at) {
  const base = searching(at);
  const map = `<core-map [label]="'What there is, on a map' | text" [places]="places()" [(selected)]="selected" />`;
  const SELECTED =
    '  protected readonly selected = signal<string | undefined>(undefined);';
  const members = `${SELECTED}
  protected readonly chosen = computed(() => this.listings().find(({ id }) => id === this.selected()));`;
  const row = `<entity-listing-row [listing]="listing" [link]="${LISTING_PAGE}" />`;
  return {
    ...base,
    doc: 'What a search found, where it is, with the price on every pin.',
    options: [],
    skeleton: 'picture',
    above: COUNT,
    below: PAGES,
    injects: '  private readonly market = inject(MarketStore);',
    inputs: [
      ...base.inputs,
      { name: 'places', type: 'readonly MapPlace[]', value: 'places()' },
    ],
    members: `  protected readonly places = computed((): readonly MapPlace[] => {
    const { language } = this.market.configuration();
    return (this.search.result()?.items ?? []).map(({ id, title, price, location }) => ({
      id,
      label: title,
      coordinates: location.coordinates,
      text: formatMoney(price, language),
    }));
  });`,
    designs: {
      split: {
        doc: 'The list beside its map. What somebody points at in one lights up in the other.',
        template: `<div class="split">
  <ul>
    @for (listing of listings(); track listing.id) {
      <li [class.chosen]="listing.id === selected()" (mouseenter)="selected.set(listing.id)" (focusin)="selected.set(listing.id)">${row}</li>
    }
  </ul>
  ${map}
</div>`,
        styles: `${PLAIN_LIST}
.split { display: grid; gap: calc(var(--space) * 5); }
core-map { display: block; block-size: min(60svh, 36rem); }
li { padding: calc(var(--space) * 2); border-radius: var(--radius); }
.chosen { background: var(--color-surface); box-shadow: inset 3px 0 var(--color-primary); }
@container (width < 48rem) { core-map { order: -1; } }
@container (width >= 48rem) { .split { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); } core-map { position: sticky; inset-block-start: calc(var(--frame-top, 0px) + var(--space) * 4); } }`,
        members: SELECTED,
      },
      'full screen': {
        doc: 'Nearly nothing but the map. A pin brings up its listing at the bottom.',
        template: `<div class="stage">
  ${map}
  @if (chosen(); as listing) {
    <div class="card" aria-live="polite">${row}</div>
  }
</div>`,
        styles: `.stage { position: relative; }
core-map { display: block; block-size: min(78svh, 52rem); }
.card { position: absolute; inset: auto calc(var(--space) * 3) calc(var(--space) * 3); z-index: 1; max-inline-size: 30rem; padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow-large, 0 8px 24px rgb(0 0 0 / 0.2)); }`,
        members,
      },
    },
    proof: undefined,
    tests: [
      `  it('says in words what is on the map', async () => {
    mountResultMap({ design: 'split' });

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(0);
    expect(screen.getByText('3 found')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('brings up what somebody chose on the map', async () => {
    const api = mountResultMap({ design: 'full-screen' });
    api.onGet('markets/wheels/search', createSearchResult(listings.slice(0, 1)));

    await userEvent.click(await screen.findByRole('button', { name: /Harbour loft/ }));

    expect(await screen.findByRole('link', { name: /Harbour loft/ })).toBeInstanceOf(HTMLElement);
  });`,
      hidden(at),
      retried(at),
    ],
  };
}

/** Results by day, for tickets, courses, auctions and whatever else ends or starts. */
export function resultCalendar(at) {
  const base = searching(at);
  const row = `<entity-listing-row [listing]="listing" [link]="${LISTING_PAGE}" />`;
  return {
    ...base,
    doc: 'What a search found by its day: when it takes place or ends, or when it came in.',
    options: [],
    skeleton: 'table',
    above: COUNT,
    below: PAGES,
    injects: '  private readonly market = inject(MarketStore);',
    inputs: [
      { name: 'days', type: 'readonly ResultDay[]', value: 'days()' },
      { name: 'language', type: 'string', value: 'language()' },
    ],
    before: `/** A day with something on it. */
export interface ResultDay {
  readonly day: Day;
  readonly listings: readonly Listing[];
}`,
    members: `  protected readonly language = computed(() => this.market.configuration().language);
  protected readonly days = computed((): readonly ResultDay[] =>
    [...groupBy(this.search.result()?.items ?? [], (listing) => this.dayOf(listing))]
      .map(([day, listings]) => ({ day, listings }))
      .sort((one, other) => one.day.localeCompare(other.day)),
  );

  /** The first date the catalog asks for, such as when a concert is. */
  private dayOf({ type, attributes, endsAt, publishedAt }: Listing): Day {
    const dates = (this.market.configuration().catalog[type]?.attributes ?? []).filter(({ type }) => type === 'date');
    const said = dates.map(({ name }) => attributes[name]).find((value) => typeof value === 'string');
    return String(said ?? endsAt ?? publishedAt).slice(0, 10);
  }`,
    designs: {
      month: {
        doc: 'A calendar with the number of listings on each day.',
        template: `<div class="month">
  <ds-calendar [language]="language()" [value]="chosen()" (valueChange)="day.set($event)" [note]="note()" [unavailable]="isEmpty()" [previousLabel]="'Previous month' | text" [nextLabel]="'Next month' | text" />
  <section>
    <h3>{{ chosen() | date: 'long' }}</h3>
    <ul>
      @for (listing of there(); track listing.id) {
        <li>${row}</li>
      }
    </ul>
  </section>
</div>`,
        styles: `${PLAIN_LIST}
.month { display: grid; gap: calc(var(--space) * 6); align-items: start; }
h3 { margin: 0 0 calc(var(--space) * 3); font: 600 1.125rem / 1.3 var(--font-heading); }
li + li { margin-block-start: calc(var(--space) * 3); }
@container (width >= 48rem) { .month { grid-template-columns: 22rem minmax(0, 1fr); } }`,
        members: `  /** The first day with something, until somebody chooses another. */
  protected readonly day = signal<Day | undefined>(undefined);
  protected readonly chosen = computed(() => this.day() ?? this.days()[0]?.day ?? '');
  private readonly counts = computed(() => new Map(this.days().map(({ day, listings }) => [day, listings.length])));
  protected readonly note = computed(() => {
    const counts = this.counts();
    return (day: Day) => (counts.has(day) ? String(counts.get(day)) : '');
  });
  protected readonly isEmpty = computed(() => {
    const counts = this.counts();
    return (day: Day) => !counts.has(day);
  });
  protected readonly there = computed(
    () => this.days().find(({ day }) => day === this.chosen())?.listings ?? [],
  );`,
      },
      agenda: {
        doc: 'Day after day, only those with something on them.',
        template: `<ol>
  @for (one of days(); track one.day) {
    <li>
      <h3><time [attr.datetime]="one.day">{{ one.day | date: 'long' }}</time></h3>
      <ul>
        @for (listing of one.listings; track listing.id) {
          <li>${row}</li>
        }
      </ul>
    </li>
  }
</ol>`,
        styles: `${PLAIN_LIST}
ol > li { display: grid; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 5); border-block-start: 1px solid var(--color-border); }
h3 { margin: 0; font: 600 1rem / 1.3 var(--font-heading); }
ul { display: grid; gap: calc(var(--space) * 3); }
@container (width >= 48rem) { ol > li { grid-template-columns: 14rem minmax(0, 1fr); } }`,
      },
    },
    proof: { text: '/Harbour loft/' },
    tests: [
      `  it('shows what is on the day somebody chose', async () => {
    const api = mountResultCalendar({ design: 'month' });
    api.onGet('markets/wheels/search', answerSearch(listings));
    await screen.findByText(/Harbour loft/);

    await userEvent.click(screen.getByRole('button', { name: /14/ }));

    expect(await screen.findByText(/Garden room/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(/Harbour loft/)).toBeNull();
  });`,
      `  it('goes by the date the catalog asks for', async () => {
    const api = mountResultCalendar({ design: 'agenda' });
    useMarket({
      market: 'wheels',
      catalog: { concert: { label: 'Concerts', attributes: [{ name: 'starts', label: 'Starts', type: 'date' }] } },
    });
    api.onGet('markets/wheels/search', createSearchResult([
      listingMother.build({ title: 'Night train', type: 'concert', attributes: { starts: '2026-05-04' } }),
    ]));

    await screen.findByText(/Night train/);
    expect(document.querySelector('time')?.dateTime).toBe('2026-05-04');
  });`,
      hidden(at),
      retried(at),
    ],
  };
}

/** The best few of the results, next to each other. */
export function resultComparison(at) {
  const base = searching(at);
  return {
    ...base,
    doc: 'The best few of what a search found, next to each other.',
    options: [number('count', 'How many to compare', 3, 2, 5)],
    inputs: [
      { name: 'listings', type: 'readonly Listing[]', value: 'best()' },
      { name: 'type', type: 'ListingType', value: 'type()' },
    ],
    injects: '  private readonly market = inject(MarketStore);',
    above: `<h2>{{ 'The best {count}, side by side' | text: { count: best().length } }}</h2>`,
    styles: `${HOST}
h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.375rem / 1.3 var(--font-heading); }`,
    members: `  /** Only what is of the same type has the same things to compare. */
  protected readonly best = computed(() => {
    const items = this.search.result()?.items ?? [];
    return items.filter(({ type }) => type === items[0].type).slice(0, this.options.count);
  });
  protected readonly type = computed((): ListingType => {
    const { catalog } = this.market.configuration();
    return catalog[this.best()[0]?.type] ?? { label: '', attributes: [] };
  });`,
    designs: {
      'side by side': {
        doc: 'A card for each, with the same facts in the same place.',
        template: `<ul>
  @for (listing of listings(); track listing.id) {
    <li><entity-listing-comparison-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { display: flex; gap: calc(var(--space) * 4); overflow-x: auto; }
li { flex: 1 0 min(70%, 15rem); }`,
      },
    },
    proof: { text: '/Harbour loft/' },
    tests: [
      `  it('compares no more than the market wants', async () => {
    const api = mountResultComparison({ options: { count: 2 } });
    api.onGet('markets/wheels/search', answerSearch(listings));

    await screen.findAllByText(/Blue tandem/);
    expect(screen.queryByText(/Garden room/)).toBeNull();
  });`,
      `  it('leaves out what has other attributes', async () => {
    const api = mountResultComparison();
    api.onGet('markets/wheels/search', createSearchResult([
      listingMother.build({ id: 'demo:1', title: 'Harbour loft', type: 'home' }),
      listingMother.build({ id: 'demo:2', title: 'Blue tandem', type: 'bike' }),
    ]));

    await screen.findAllByText(/Harbour loft/);
    expect(screen.queryByText(/Blue tandem/)).toBeNull();
  });`,
      hidden(at),
      retried(at),
    ],
  };
}

/** Results sorted into a few heaps. */
export function groupedResults(at) {
  const base = searching(at);
  return {
    ...base,
    doc: 'What a search found, sorted into a few heaps, for people who only half know what they want.',
    options: [],
    above: COUNT,
    below: PAGES,
    designs: {
      'by category': {
        doc: 'A shelf for each category, with the way to all of it.',
        template: `@for (group of groups(); track group.id) {
  <section>
    <header>
      <h3>{{ group.first.categoryName | text }}</h3>
      <a dsLink [coreMarketLink]="'discovery/categories/category/' + group.id">{{ 'See all' | text }}</a>
    </header>
    <ul>
      @for (listing of group.items; track listing.id) {
        <li><entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
      }
    </ul>
  </section>
}`,
        styles: `${PLAIN_LIST}
section { margin-block-end: calc(var(--space) * 8); }
h3 { margin: 0; font: 600 1.25rem / 1.3 var(--font-heading); }
header { display: flex; align-items: baseline; justify-content: space-between; gap: calc(var(--space) * 4); margin-block-end: calc(var(--space) * 3); }
ul { display: grid; grid-auto-flow: column; grid-auto-columns: min(42%, 13rem); gap: calc(var(--space) * 4); overflow-x: auto; scroll-snap-type: x proximity; }
li { scroll-snap-align: start; }`,
        members: `  protected readonly groups = computed(() =>
    [...groupBy(this.listings(), ({ categoryId }) => categoryId)].map(([id, items]) => ({ id, items, first: items[0] })),
  );`,
      },
    },
    proof: { text: '/Harbour loft/' },
    tests: [
      `  it('has a shelf for each category', async () => {
    const api = mountGroupedResults();
    api.onGet('markets/wheels/search', createSearchResult([
      listingMother.build({ id: 'demo:1', categoryId: 'demo:1', categoryName: 'Homes' }),
      listingMother.build({ id: 'demo:2', categoryId: 'demo:2', categoryName: 'Bikes' }),
      listingMother.build({ id: 'demo:3', categoryId: 'demo:1', categoryName: 'Homes' }),
    ]));

    await screen.findByRole('heading', { name: 'Homes' });
    expect(screen.getAllByRole('link', { name: 'See all' }).map((link) => link.getAttribute('href'))).toEqual([
      '/wheels/discovery/categories/category/demo:1',
      '/wheels/discovery/categories/category/demo:2',
    ]);
  });`,
      hidden(at),
      retried(at),
    ],
  };
}

/** What helps when nothing was found. */
export function noResults(at) {
  const base = searching(at);
  return {
    ...base,
    doc: 'Shows up when a search finds nothing, with something to do about it.',
    options: [
      text('title', 'Heading', 'Nothing fits exactly'),
      text(
        'text',
        'What it says',
        'Try other words, or leave something open. New things come in every day.',
      ),
    ],
    // As long as something is found, it isn’t there at all.
    resources: [
      { name: 'search', call: 'injectSearch<Listing>()', has: 'isNothing()' },
    ],
    host: `{ '[hidden]': '!isNothing()' }`,
    injects: injectStore(at),
    inputs: [
      { name: 'query', type: 'SearchQuery', value: 'search.query()' },
      { name: 'listings', type: 'readonly Listing[]', value: 'newest()' },
    ],
    outputs: [
      { name: 'cleared', type: 'string', call: 'clear($event)' },
      { name: 'restarted', call: 'restart()' },
    ],
    members: `  protected readonly isNothing = computed(() => this.search.result()?.total === 0 && !this.search.error());
  private readonly others = this.store.list(() =>
    this.isNothing() ? { sort: '-publishedAt', filters: { status: 'live' }, pageSize: 4 } : undefined,
  );
  protected readonly newest = computed(() =>
    this.others.hasValue() ? (this.others.value()?.items ?? []) : [],
  );

  /** One filter less, everything else stays. */
  protected clear(name: string): void {
    const { filters } = this.search.query();
    void this.search.filter(Object.fromEntries(Object.entries(filters).filter(([one]) => one !== name)));
  }

  protected async restart(): Promise<void> {
    await this.search.search('');
    await this.search.clearFilters();
  }`,
    styles: `${HOST}
:host([hidden]) { display: none; }`,
    designs: {
      'change the search': {
        doc: 'What somebody asked for, piece by piece, to take away what is too much.',
        template: `<div class="box">
  <ds-icon name="search" [size]="32" />
  <h2>{{ options().title | text }}</h2>
  <p>{{ options().text | text }}</p>
  @if (names().length) {
    <ds-chip-group [label]="'What you asked for' | text">
      @for (name of names(); track name) {
        <ds-chip [removeLabel]="'Remove {filter}' | text: { filter: (labelOf(name) | text) }" (removed)="cleared.emit(name)">{{ labelOf(name) | text }}</ds-chip>
      }
    </ds-chip-group>
  }
  <button type="button" dsButton (click)="restarted.emit()">{{ 'Show everything' | text }}</button>
</div>
@if (listings().length) {
  <h3>{{ 'New these days' | text }}</h3>
  <ul>
    @for (listing of listings(); track listing.id) {
      <li><entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
    }
  </ul>
}`,
        styles: `${PLAIN_LIST}
.box { display: grid; justify-items: center; gap: calc(var(--space) * 4); padding: calc(var(--space) * 12) calc(var(--space) * 4); text-align: center; }
h2, p { margin: 0; }
h2 { font: 600 1.5rem / 1.3 var(--font-heading); }
p { max-inline-size: 46ch; ${MUTED} }
h3 { margin: 0 0 calc(var(--space) * 4); font: 600 1.25rem / 1.3 var(--font-heading); }
ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(calc(50% - var(--space) * 2), 12rem), 1fr)); gap: calc(var(--space) * 4); }`,
        members: `  private readonly catalog = inject(MarketStore).configuration().catalog;
  protected readonly names = computed(() =>
    Object.entries(this.query().filters).filter(([, value]) => isFilterSet(value)).map(([name]) => name),
  );

  protected labelOf(name: string): string {
    const attributes = Object.values(this.catalog).flatMap((type) => type.attributes);
    return attributes.find((attribute) => attribute.name === name)?.label ?? sentence(name);
  }`,
        before: `const sentence = (name: string) => \`\${name[0].toUpperCase()}\${name.slice(1)}\`;`,
      },
    },
    mount: {
      ...base.mount,
      seed: seedOf(
        at,
        "{ listings: [listingMother.build({ id: 'demo:9', title: 'Fresh arrival' })] }",
      ),
      arrange: `const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', createSearchResult([]));`,
    },
    proof: { by: 'Role', text: `'button', { name: 'Show everything' }` },
    tests: [
      `  it('isn’t there as long as something was found', async () => {
    const api = mountNoResults();
    api.onGet('markets/wheels/search', answerSearch(listings));

    await expect.poll(() => api.reads.length).toBe(1);
    expect(screen.queryByRole('button', { name: 'Show everything' })).toBeNull();
  });`,
      `  it('starts over', async () => {
    mountNoResults();
    await TestBed.inject(Router).navigateByUrl('/?q=unicorn');

    await userEvent.click(await screen.findByRole('button', { name: 'Show everything' }));

    await expect.poll(() => TestBed.inject(Router).url).toBe('/');
  });`,
      `  it('takes away one thing somebody asked for', async () => {
    mountNoResults();
    await TestBed.inject(Router).navigateByUrl('/?q=bike&f.color=Red');

    await userEvent.click(await screen.findByRole('button', { name: 'Remove Color' }));

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?q=bike');
  });`,
      `  it('shows what came in lately', async () => {
    mountNoResults();

    expect(await screen.findByText(/Fresh arrival/)).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

const ORDERS = `/** One way to put results in order. */
export interface ResultOrder {
  readonly value: string;
  readonly label: string;
}

const ORDERS: readonly ResultOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];`;

/** In which order results come. */
export function sortMenu(at) {
  const base = searching(at);
  return {
    ...base,
    doc: 'In which order the results come.',
    options: [text('label', 'Name of it', 'Order')],
    before: ORDERS,
    resources: [],
    injects: '  protected readonly search = injectSearch<Listing>();',
    members: '  protected readonly orders = ORDERS;',
    styles: ':host { display: block; }',
    skeleton: 'bar',
    inputs: [
      { name: 'orders', type: 'readonly ResultOrder[]', value: 'orders' },
      { name: 'sort', type: 'string', value: 'search.query().sort' },
    ],
    outputs: [
      { name: 'sorted', type: 'string', call: 'search.sortBy($event)' },
    ],
    designs: {
      list: {
        doc: 'A field to choose from, as every phone and computer has it.',
        template: `<label>
  <span>{{ options().label | text }}</span>
  <select dsSelect [value]="sort()" (valueChange)="sorted.emit($event)">
    @for (order of orders(); track order.value) {
      <option [value]="order.value">{{ order.label | text }}</option>
    }
  </select>
</label>`,
        styles: `label { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); }
span { ${MUTED} }`,
      },
    },
    proof: { text: "'Newest first'" },
    tests: [
      `  it('writes the order into the address', async () => {
    mountSortMenu();

    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Order' }), 'Cheapest first');

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?sort=price');
  });`,
      `  it('shows which one it is', async () => {
    mountSortMenu();
    await TestBed.inject(Router).navigateByUrl('/?sort=-price');

    const menu = await screen.findByRole<HTMLSelectElement>('combobox', { name: 'Order' });
    await expect.poll(() => menu.selectedOptions[0].textContent?.trim()).toBe('Most expensive first');
  });`,
    ],
  };
}
