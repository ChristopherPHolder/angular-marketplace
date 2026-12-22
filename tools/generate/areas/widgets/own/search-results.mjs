/** Ways to look at what a search found. They share the search of the page they are on. */
import { entityOf } from '../../about.mjs';
import { arrange } from '../../looks.mjs';
import { number, text } from '../../options.mjs';
import { injectStore, seedOf } from '../../families/about.mjs';
import { tableLook, viewOf } from '../../families/collection.mjs';
import { BOX, MUTED, PLAIN_LIST } from '../../families/dress.mjs';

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
          : {
              ...arrange(look, {
                items: 'listings',
                ownCells: true,
                pairs: true,
                track: 'item.id',
                type: 'Listing',
                label: "'What we found'",
                group,
                cell: (kind) => viewOf(at, entityOf('listing'), kind, { view }),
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
      'compact rows': { view: 'row' },
      'detailed rows': { view: 'detailed-card' },
      table: {
        look: 'table',
      },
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
      masonry: { view: 'hover-card' },
      mosaic: { view: 'overlay-card' },
      'featured first': { view: 'overlay-card' },
      'images only': { view: 'tile' },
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
    designs: {
      ...drawn(at, {
        'swipe deck': { view: 'overlay-card' },
        wall: { view: 'hover-card' },
      }),
      'full-screen feed': {
        doc: 'One thing fills the screen. A flick shows the next.',
        template: `<ul tabindex="0" [attr.aria-label]="'What we found' | text">
  @for (listing of listings(); track listing.id) {
    <li><entity-listing-overlay-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { block-size: min(82svh, 56rem); overflow-y: auto; overscroll-behavior: contain; scroll-snap-type: y mandatory; border-radius: var(--radius); }
li { display: grid; block-size: 100%; scroll-snap-align: start; }
li + li { margin-block-start: calc(var(--space) * 2); }`,
      },
      'video reel': {
        doc: 'Tall and beside each other, with the seller’s video where there is one.',
        template: `<ds-swiper [label]="'What we found' | text" [previousLabel]="'Previous' | text" [nextLabel]="'Next' | text" [itemsPerView]="1.4" [itemsPerViewWide]="4" [dots]="false">
  @for (listing of listings(); track listing.id) {
    <ds-swiper-slide><entity-listing-video-card [listing]="listing" [link]="${LISTING_PAGE}" /></ds-swiper-slide>
  }
</ds-swiper>`,
      },
    },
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
  const map = (more = '') =>
    `<core-map [label]="'What there is, on a map' | text" [places]="places()" [(selected)]="selected"${more} />`;
  const members = `  protected readonly selected = signal<string | undefined>(undefined);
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
  ${map()}
</div>`,
        styles: `${PLAIN_LIST}
.split { display: grid; gap: calc(var(--space) * 5); }
core-map { display: block; block-size: min(60svh, 36rem); }
li { padding: calc(var(--space) * 2); border-radius: var(--radius); }
.chosen { background: var(--color-surface); box-shadow: inset 3px 0 var(--color-primary); }
@container (width < 48rem) { core-map { order: -1; } }
@container (width >= 48rem) { .split { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); } core-map { position: sticky; inset-block-start: calc(var(--frame-top, 0px) + var(--space) * 4); } }`,
        members:
          '  protected readonly selected = signal<string | undefined>(undefined);',
      },
      'full screen': {
        doc: 'Nearly nothing but the map. A pin brings up its listing at the bottom.',
        template: `<div class="stage">
  ${map()}
  @if (chosen(); as listing) {
    <div class="card" aria-live="polite">${row}</div>
  }
</div>`,
        styles: `.stage { position: relative; }
core-map { display: block; block-size: min(78svh, 52rem); }
.card { position: absolute; inset: auto calc(var(--space) * 3) calc(var(--space) * 3); z-index: 1; max-inline-size: 30rem; padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow-large, 0 8px 24px rgb(0 0 0 / 0.2)); }`,
        members,
      },
      clusters: {
        doc: 'How much there is in each town. One press shows what.',
        template: `<div class="towns">
  <core-map [label]="'Towns with something in them' | text" [places]="towns()" [(selected)]="town" />
  <ds-chip-group scrolling [label]="'Towns' | text">
    @for (one of towns(); track one.id) {
      <ds-chip selectable [selected]="one.id === town()" (selectedChange)="town.set($event ? one.id : undefined)">{{ one.label }} <small>{{ one.text }}</small></ds-chip>
    }
  </ds-chip-group>
</div>
<ul>
  @for (listing of there(); track listing.id) {
    <li><entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
.towns { display: grid; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 5); }
core-map { display: block; block-size: 24rem; }
small { ${MUTED} }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 12rem), 1fr)); gap: calc(var(--space) * 4); }`,
        members: `  protected readonly town = signal<string | undefined>(undefined);
  protected readonly towns = computed((): readonly MapPlace[] =>
    [...groupBy(this.listings(), ({ location }) => location.city)].map(([city, found]) => ({
      id: city,
      label: city,
      coordinates: found[0].location.coordinates,
      text: String(found.length),
    })),
  );
  /** All of them, until somebody chooses a town. */
  protected readonly there = computed(() =>
    this.listings().filter(({ location }) => !this.town() || location.city === this.town()),
  );`,
      },
      'list on top': {
        doc: 'A strip of cards over the map, to go through with a thumb.',
        template: `<ul class="strip" tabindex="0" [attr.aria-label]="'What we found' | text">
  @for (listing of listings(); track listing.id) {
    <li (focusin)="selected.set(listing.id)" (mouseenter)="selected.set(listing.id)">${row}</li>
  }
</ul>
${map()}`,
        styles: `${PLAIN_LIST}
.strip { display: flex; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 4); padding-block-end: calc(var(--space) * 2); overflow-x: auto; scroll-snap-type: x proximity; }
.strip li { flex: 0 0 min(85%, 20rem); scroll-snap-align: start; }
core-map { display: block; block-size: min(60svh, 34rem); }`,
        members:
          '  protected readonly selected = signal<string | undefined>(undefined);',
      },
    },
    proof: undefined,
    tests: [
      `  it.each(['split', 'clusters', 'list-on-top'])('says in words what is on the map as “%s”', async (design) => {
    mountResultMap({ design });

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(0);
    expect(screen.getByText('3 found')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('brings up what somebody chose on the map', async () => {
    mountResultMap({ design: 'full-screen' });

    await userEvent.click(await screen.findByRole('button', { name: /Harbour loft/ }));

    expect(await screen.findByRole('link', { name: /Harbour loft/ })).toBeInstanceOf(HTMLElement);
  });`,
      `  it('shows only what is in the town somebody chose', async () => {
    const api = mountResultMap({ design: 'clusters' });
    api.onGet('markets/wheels/search', createSearchResult([
      listingMother.build({ id: 'demo:1', title: 'Harbour loft' }),
      { ...listingMother.list(2)[1], id: 'demo:2', title: 'Blue tandem' },
    ]));
    await screen.findByText(/Blue tandem/);

    await userEvent.click(screen.getByRole('button', { name: /^Eastmere/ }));

    await expect.poll(() => screen.queryByText(/Blue tandem/)).toBeNull();
    expect(screen.getByText(/Harbour loft/)).toBeInstanceOf(HTMLElement);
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
      week: {
        doc: 'Seven days beside each other, from the first day with something on it.',
        template: `<div class="turn">
  <button type="button" dsButton variant="secondary" size="small" [disabled]="from() <= first()" (click)="move(-7)">{{ 'Earlier' | text }}</button>
  <button type="button" dsButton variant="secondary" size="small" [disabled]="to() >= last()" (click)="move(7)">{{ 'Later' | text }}</button>
</div>
<ol>
  @for (one of week(); track one.day) {
    <li [class.free]="!one.listings.length">
      <h3>{{ one.day | date: 'medium' }}</h3>
      @for (listing of one.listings; track listing.id) {
        <entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" />
      }
    </li>
  }
</ol>`,
        styles: `${PLAIN_LIST}
.turn { display: flex; justify-content: space-between; margin-block-end: calc(var(--space) * 3); }
ol { display: grid; gap: calc(var(--space) * 3); }
li { display: grid; align-content: start; gap: calc(var(--space) * 3); min-inline-size: 0; padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); }
.free { opacity: 0.6; }
h3 { margin: 0; font: 600 0.875rem / 1.3 var(--font-heading); }
@container (width >= 60rem) { ol { grid-template-columns: repeat(7, minmax(0, 1fr)); } }`,
        members: `  private readonly moved = signal(0);
  protected readonly first = computed(() => this.days()[0]?.day ?? '');
  protected readonly last = computed(() => this.days().at(-1)?.day ?? '');
  protected readonly from = computed(() => addDays(this.first(), this.moved()));
  protected readonly to = computed(() => addDays(this.from(), 6));
  protected readonly week = computed(() =>
    daysIn({ from: this.from(), to: this.to() }).map((day) => ({
      day,
      listings: this.days().find((one) => one.day === day)?.listings ?? [],
    })),
  );

  protected move(days: number): void {
    this.moved.update((moved) => moved + days);
  }`,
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
    expect(screen.getByRole('listitem', { name: '' }).querySelector('time')?.dateTime).toBe('2026-05-04');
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
      matrix: {
        doc: 'One attribute per line, for people who want to know exactly.',
        template: `<div class="table" tabindex="0" role="region" [attr.aria-label]="'Comparison' | text">
  <core-comparison-table [type]="type()" [listings]="compared()" />
</div>
<ul>
  @for (listing of listings(); track listing.id) {
    <li><a dsLink [coreMarketLink]="${LISTING_PAGE}">{{ listing | listingTitle }}</a> <strong>{{ listing.price | money }}</strong></li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
.table { overflow-x: auto; }
ul { display: grid; gap: calc(var(--space) * 2); margin-block-start: calc(var(--space) * 4); }
li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 2); }`,
        members: `  protected readonly compared = computed((): readonly ComparedListing[] =>
    this.listings().map(({ id, title, attributes: values }) => ({ id, title, values })),
  );`,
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
  const strip = `${PLAIN_LIST}
section { margin-block-end: calc(var(--space) * 8); }
h3 { margin: 0; font: 600 1.25rem / 1.3 var(--font-heading); }
header { display: flex; align-items: baseline; justify-content: space-between; gap: calc(var(--space) * 4); margin-block-end: calc(var(--space) * 3); }
small { ${MUTED} }`;
  const cards = `<ul>
      @for (listing of group.items; track listing.id) {
        <li><entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
      }
    </ul>`;
  const rows = `<ul>
      @for (listing of group.items; track listing.id) {
        <li><entity-listing-row [listing]="listing" [link]="${LISTING_PAGE}" /></li>
      }
    </ul>`;
  const groupsBy = (key) => `  protected readonly groups = computed(() =>
    [...groupBy(this.listings(), ({ ${key} }) => ${key})].map(([id, items]) => ({ id, items, first: items[0] })),
  );`;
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
    ${cards}
  </section>
}`,
        styles: `${strip}
ul { display: grid; grid-auto-flow: column; grid-auto-columns: min(42%, 13rem); gap: calc(var(--space) * 4); overflow-x: auto; scroll-snap-type: x proximity; }
li { scroll-snap-align: start; }`,
        members: groupsBy('categoryId'),
      },
      'by price': {
        doc: 'From little to much, in three steps that fit what was found.',
        template: `@for (group of groups(); track group.from) {
  <section>
    <header>
      <h3>{{ '{from} to {to}' | text: { from: (amount(group.from) | money), to: (amount(group.to) | money) } }}</h3>
      <small>{{ group.items.length | number }}</small>
    </header>
    ${cards}
  </section>
}`,
        styles: `${strip}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 11rem), 1fr)); gap: calc(var(--space) * 4); }`,
        members: `  protected readonly groups = computed(() => {
    const sorted = [...this.listings()].sort((one, other) => one.price.amount - other.price.amount);
    return chunk(sorted, Math.ceil(sorted.length / STEPS)).map((items) => ({
      items,
      from: items[0].price.amount,
      to: items[items.length - 1].price.amount,
    }));
  });

  protected amount(amount: number): Money {
    return { ...this.listings()[0].price, amount };
  }`,
        before: 'const STEPS = 3;',
      },
      'by distance': {
        doc: 'What is close comes first, once somebody said where they are.',
        template: `@if (position.coordinates()) {
  @for (group of groups(); track group.within) {
    <section>
      <header><h3>{{ (group.within ? 'Within {count} km' : 'Further away') | text: { count: group.within } }}</h3></header>
      ${rows}
    </section>
  }
} @else {
  <div class="ask">
    <p>{{ (position.state() === 'refused' ? 'We don’t know where you are, so here is everything.' : 'Say where you are, and what is close comes first.') | text }}</p>
    <button type="button" dsButton variant="secondary" [loading]="position.state() === 'asking'" (click)="position.ask()">
      <ds-icon name="map-pin" /> {{ 'Use where I am' | text }}
    </button>
  </div>
  <ul>
    @for (listing of listings(); track listing.id) {
      <li><entity-listing-row [listing]="listing" [link]="${LISTING_PAGE}" /></li>
    }
  </ul>
}`,
        styles: `${strip}
.ask { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 4); ${BOX} }
.ask p { margin: 0; }
ul { display: grid; gap: calc(var(--space) * 3); }`,
        before: `/** Kilometres. What is further than the last has no number. */
const RINGS = [5, 25, 100];`,
        members: `  protected readonly position = inject(OwnPosition);
  protected readonly groups = computed(() => {
    const here = this.position.coordinates();
    if (!here) return [];
    const near = this.listings()
      .map((listing) => ({ listing, away: distanceBetween(here, listing.location.coordinates) / 1000 }))
      .sort((one, other) => one.away - other.away);
    const rings = groupBy(near, ({ away }) => RINGS.find((ring) => away <= ring) ?? 0);
    return [...rings].map(([within, found]) => ({ within, items: found.map(({ listing }) => listing) }));
  });`,
      },
      'by seller': {
        doc: 'What each seller has, to put things into one parcel.',
        template: `<div class="sellers">
  @for (group of groups(); track group.id) {
    <section>
      <header>
        <ds-avatar [name]="group.first.sellerName" />
        <h3><a dsLink look="quiet" [coreMarketLink]="'listing/sellers/seller-profile/' + group.id">{{ group.first.sellerName }}</a></h3>
        <small>{{ '{count} here' | text: { count: group.items.length } }}</small>
      </header>
      ${rows}
    </section>
  }
</div>`,
        styles: `${strip}
.sellers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: calc(var(--space) * 5); align-items: start; }
section { margin: 0; ${BOX} }
header { justify-content: start; align-items: center; }
small { margin-inline-start: auto; }
ul { display: grid; gap: calc(var(--space) * 3); }`,
        members: groupsBy('sellerId'),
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
      `  it('goes from little to much', async () => {
    const api = mountGroupedResults({ design: 'by-price' });
    api.onGet('markets/wheels/search', answerSearch([...listings].reverse()));

    const steps = await screen.findAllByRole('heading', { name: / to / });
    expect(steps[0].textContent).toContain('80');
    expect(steps[2].textContent).toContain('950');
  });`,
      `  it('shows everything as it is when nobody says where they are', async () => {
    mountGroupedResults({ design: 'by-distance' });

    await userEvent.click(await screen.findByRole('button', { name: 'Use where I am' }));

    expect(await screen.findByText('We don’t know where you are, so here is everything.')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/Harbour loft/)).toBeInstanceOf(HTMLElement);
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
    const { [name]: _gone, ...filters } = this.search.query().filters;
    void this.search.filter(filters);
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
</div>`,
        styles: `.box { display: grid; justify-items: center; gap: calc(var(--space) * 4); padding: calc(var(--space) * 12) calc(var(--space) * 4); text-align: center; }
h2, p { margin: 0; }
h2 { font: 600 1.5rem / 1.3 var(--font-heading); }
p { max-inline-size: 46ch; ${MUTED} }`,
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
      similar: {
        doc: 'The newest things there are, so nobody ends in an empty room.',
        template: `<h2>{{ options().title | text }}</h2>
<p>{{ 'These came in lately. Maybe one of them does it.' | text }}</p>
<ul>
  @for (listing of listings(); track listing.id) {
    <li><entity-listing-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
  }
</ul>
<button type="button" dsButton variant="secondary" (click)="restarted.emit()">{{ 'Show everything' | text }}</button>`,
        styles: `h2 { margin: 0; font: 600 1.5rem / 1.3 var(--font-heading); }
p { margin: var(--space) 0 calc(var(--space) * 5); ${MUTED} }
${PLAIN_LIST}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 13rem), 1fr)); gap: calc(var(--space) * 4); margin-block-end: calc(var(--space) * 5); }`,
      },
      'set an alert': {
        doc: 'Offers to say when something comes in that fits.',
        template: `<div class="alert">
  <ds-icon name="bell" [size]="28" />
  <div>
    <h2>{{ options().title | text }}</h2>
    <p>{{ (query().text ? 'We can tell you as soon as somebody offers “{what}”.' : 'We can tell you as soon as something fits.') | text: { what: query().text } }}</p>
  </div>
  <a dsButton coreMarketLink="search/saved-searches/saved-searches" [marketLinkParams]="{ q: query().text }">{{ 'Tell me about it' | text }}</a>
  <button type="button" dsButton variant="ghost" (click)="restarted.emit()">{{ 'Show everything' | text }}</button>
</div>`,
        styles: `.alert { display: grid; gap: calc(var(--space) * 4); ${BOX} }
h2, p { margin: 0; }
h2 { font: 600 1.25rem / 1.3 var(--font-heading); }
@container (width >= 48rem) { .alert { grid-template-columns: auto 1fr auto auto; align-items: center; } }`,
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
    mountNoResults({ design: 'similar' });

    expect(await screen.findByText(/Fresh arrival/)).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

const ORDERS = `/** One way to put results in order. */
export interface ResultOrder {
  readonly value: string;
  readonly label: string;
  readonly icon: IconName;
}

const ORDERS: readonly ResultOrder[] = [
  { value: '', label: 'Best match', icon: 'sparkles' },
  { value: '-publishedAt', label: 'Newest first', icon: 'clock' },
  { value: 'price', label: 'Cheapest first', icon: 'trend-down' },
  { value: '-price', label: 'Most expensive first', icon: 'trend-up' },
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
      chips: {
        doc: 'Every order in sight, one press away.',
        template: `<ds-chip-group scrolling [label]="options().label | text">
  @for (order of orders(); track order.value) {
    <ds-chip selectable [selected]="order.value === sort()" (selectedChange)="sorted.emit(order.value)">{{ order.label | text }}</ds-chip>
  }
</ds-chip-group>`,
      },
      sheet: {
        doc: 'A small button that opens large ones, for thumbs.',
        template: `<button type="button" dsButton variant="secondary" aria-haspopup="dialog" (click)="isOpen.set(true)">
  <ds-icon name="sort" /> {{ current().label | text }}
</button>
<ds-bottom-sheet [(open)]="isOpen" [heading]="options().label | text" [closeLabel]="'Close' | text">
  <ul>
    @for (order of orders(); track order.value) {
      <li>
        <button type="button" [attr.aria-pressed]="order.value === sort()" (click)="choose(order.value)">
          <ds-icon [name]="order.icon" /> {{ order.label | text }}
        </button>
      </li>
    }
  </ul>
</ds-bottom-sheet>`,
        styles: `${PLAIN_LIST}
li button { display: flex; align-items: center; gap: calc(var(--space) * 3); inline-size: 100%; min-block-size: 52px; border: 0; border-block-end: 1px solid var(--color-border); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
[aria-pressed='true'] { color: var(--color-primary); font-weight: 600; }`,
        members: `  protected readonly isOpen = signal(false);
  protected readonly current = computed(
    () => this.orders().find(({ value }) => value === this.sort()) ?? this.orders()[0],
  );

  protected choose(sort: string): void {
    this.isOpen.set(false);
    this.sorted.emit(sort);
  }`,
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
    mountSortMenu({ design: 'chips' });
    await TestBed.inject(Router).navigateByUrl('/?sort=-price');

    const chosen = () => screen.getByRole('button', { name: 'Most expensive first' }).getAttribute('aria-pressed');
    await expect.poll(chosen).toBe('true');
  });`,
      `  it('closes the sheet after a choice', async () => {
    mountSortMenu({ design: 'sheet' });
    await userEvent.click(await screen.findByRole('button', { name: 'Best match' }));

    await userEvent.click((await screen.findAllByRole('button', { name: 'Newest first' }))[0]);

    expect(await screen.findByRole('button', { name: 'Newest first', expanded: undefined })).toBeInstanceOf(HTMLElement);
    await expect.poll(() => TestBed.inject(Router).url).toBe('/?sort=-publishedAt');
  });`,
    ],
  };
}
