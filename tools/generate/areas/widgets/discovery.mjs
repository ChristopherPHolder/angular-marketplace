/** What the widgets show that help people look around. */
import { form } from '../families/asking.mjs';
import { collection } from '../families/collection.mjs';
import { chart, stat } from '../families/numbers.mjs';
import { explainer } from '../families/reading.mjs';
import { counter, spotlight, trail } from '../families/telling.mjs';
import {
  boughtTogether,
  categoryMenu,
  dealCountdown,
  dealOfTheDay,
  similarListings,
} from './own/discovery.mjs';

const KEEP_FOUR = (store, does) => `const kept = TestBed.inject(${store});
    ['demo:4', 'demo:3', 'demo:2', 'demo:1'].forEach((id) => kept.${does}(id));`;

/** Nobody wants to open a category with nothing in it. */
const FILLED = '({ listings }) => listings > 0';
const LEAVES_OUT_EMPTY = (
  name,
) => `  it('leaves out categories with nothing in them', async () => {
    mount${name}({
      seed: {
        categories: [
          categoryMother.build({ id: 'demo:1', name: 'Bikes', status: 'visible', listings: 3 }),
          categoryMother.build({ id: 'demo:2', name: 'Boats', status: 'visible', listings: 0 }),
        ],
      },
    });

    await screen.findByText('Bikes');
    expect(screen.queryByText('Boats')).toBeNull();
  });`;

const CATEGORY_PAGE = "'discovery/categories/category/' + item.id";
const CIRCLES = {
  doc: 'Round pictures with the name below.',
  template: `<ul>
  @for (item of categories(); track item.id) {
    <li>
      <ds-image ratio="1" [src]="item.picture?.src" alt="" />
      <a dsLink look="quiet" [coreMarketLink]="${CATEGORY_PAGE}">{{ item | categoryTitle }}</a>
    </li>
  }
</ul>`,
  styles: `ul { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--space) * 5) calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }
li { position: relative; inline-size: 6.5rem; text-align: center; overflow-wrap: anywhere; }
ds-image { display: block; overflow: hidden; margin-block-end: calc(var(--space) * 2); border-radius: 50%; }
a::after { content: ''; position: absolute; inset: 0; }`,
};
const CHARTS = {
  doc: 'The first few in their order, with how much there is of each.',
  template: `<ol>
  @for (item of categories(); track item.id) {
    <li>
      <span aria-hidden="true">{{ $index + 1 }}</span>
      <ds-image ratio="1" [src]="item.picture?.src" alt="" />
      <div>
        <a dsLink look="quiet" [coreMarketLink]="${CATEGORY_PAGE}">{{ item | categoryTitle }}</a>
        <small>{{ '{count} listings' | text: { count: item.listings } }}</small>
      </div>
    </li>
  }
</ol>`,
  styles: `ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: calc(var(--space) * 2) calc(var(--space) * 8); margin: 0; padding: 0; list-style: none; }
li { position: relative; display: grid; grid-template-columns: 1.5rem 3.5rem 1fr; align-items: center; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
li > span { color: var(--color-primary); font: 700 1.25rem / 1 var(--font-heading); text-align: center; }
ds-image { overflow: hidden; border-radius: var(--radius); }
a::after { content: ''; position: absolute; inset: 0; }
small { display: block; color: var(--color-text-muted); }`,
};

export const DISCOVERY = {
  'landing/trust-strip': explainer({
    doc: 'Why people can buy here without worrying.',
    title: 'Good to know before you buy',
    rowsLabel: 'Reasons',
    rows: [
      'Your money is safe | We keep the payment until you have what you ordered.',
      'Thirty days to return | Send it back when it isn’t what you expected.',
      'Sellers we know | Everybody who sells here has shown us who they are.',
      'Somebody answers | Seven days a week, usually within the hour.',
    ],
  }),
  'landing/market-highlights': stat({
    doc: 'How much there is, in a few numbers.',
    title: 'This market right now',
    counts: [
      ['Listings', "this.store.count({ status: 'live' })"],
      ['Sold', "this.store.count({ status: 'sold' })"],
    ],
    expected: {
      seed: "{ listings: [...listingMother.list(3, { status: 'live' }), listingMother.build({ id: 'demo:9', status: 'sold' })] }",
      value: 3,
    },
    testing: ['entities/listing/testing'],
  }),
  'landing/newsletter-signup': form({
    doc: 'New things by e-mail, for people who want them.',
    title: 'The best of the week, on Fridays',
    text: 'Ten things worth a look, chosen by people. One e-mail a week, and one click to stop it.',
    fields: ['email:Email address:email!'],
    submit: 'Send it to me',
    done: 'Have a look in your inbox to confirm it',
    free: true,
  }),

  'categories/category-menu': categoryMenu,
  'categories/category-grid': collection({
    entity: 'category',
    doc: 'Categories as pictures, to start from.',
    title: 'Look around',
    empty: 'This market doesn’t sort what it has yet',
    sort: 'position',
    filters: "status: 'visible'",
    where: FILLED,
    with: "status: 'visible', listings: 12",
    count: 8,
    designs: { circles: CIRCLES },
    moreTests: [LEAVES_OUT_EMPTY('CategoryGrid')],
    all: {
      path: 'discovery/categories/category-index',
      label: 'All categories',
    },
  }),
  'categories/breadcrumbs': trail({
    entity: 'category',
    doc: 'Where somebody is, and the way back up.',
    title: 'You are here',
    steps: `[
      { label: 'All categories', path: 'discovery/categories/category-index' },
      ...(category.parentId && category.parentName
        ? [{ label: category.parentName, path: \`discovery/categories/category/\${category.parentId}\` }]
        : []),
      { label: category.name, path: \`discovery/categories/category/\${category.id}\` },
    ]`,
    with: "name: 'Road bikes', parentId: 'demo:5', parentName: 'Bikes'",
    expected: ['All categories', 'Bikes', 'Road bikes'],
  }),

  'collections/collection-carousel': collection({
    entity: 'collection',
    doc: 'Things that go together, put together by people.',
    title: 'Put together with care',
    empty: 'Nobody has put anything together yet',
    sort: '-updatedAt',
    filters: "status: 'published'",
    with: "status: 'published'",
    arrangements: { cards: 'carousel', covers: 'portrait cards' },
  }),
  'collections/collection-grid': collection({
    entity: 'collection',
    doc: 'Collections at a glance, the ones most people follow first.',
    title: 'Collections people follow',
    empty: 'Nobody has put anything together yet',
    sort: '-followers',
    filters: "status: 'published'",
    with: "status: 'published', followers: 12",
    count: 8,
    all: {
      path: 'discovery/collections/collection-index',
      label: 'All collections',
    },
  }),

  'recommendations/similar-listings': similarListings,
  'recommendations/recently-viewed': collection({
    entity: 'listing',
    doc: 'What somebody looked at before, in case it was the right one after all.',
    title: 'You looked at these',
    empty: 'What you open shows up here',
    kept: {
      injects: `  private readonly seen = inject(SeenListings);
  private readonly listingId = this.widget.context['listingId'];
  private readonly remembered = afterNextRender(() => {
    if (this.listingId) this.seen.remember(this.listingId);
  });`,
      call: 'this.seen.list()',
      without: 'this.listingId',
      arrange: KEEP_FOUR('SeenListings', 'remember'),
    },
    tests: [
      `  it('remembers the page it is on, and leaves it out', async () => {
    mountRecentlyViewed({ context: { listingId: 'demo:2' } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    await expect.poll(() => screen.queryByText(listingMother.list(2)[1].title)).toBeNull();
    expect(TestBed.inject(SeenListings).ids()[0]).toBe('demo:2');
  });`,
      `  it('shows no more than the market wants', async () => {
    mountRecentlyViewed({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });`,
    ],
  }),
  'recommendations/bought-together': boughtTogether,

  'guides/guide-teaser': spotlight({
    entity: 'guide',
    doc: 'The newest guide, for people who don’t know yet what matters.',
    title: 'Before you decide',
    empty: 'There are no guides yet',
    filters: "status: 'published'",
    picture: 'one().cover?.src',
    words: '{{ one().summary | text }}',
    small: "{{ '{count} minutes to read' | text: { count: one().minutes } }}",
    linkLabel: 'Read it',
    with: "status: 'published'",
  }),
  'guides/related-guides': collection({
    entity: 'guide',
    doc: 'More to read, the most read first.',
    title: 'Worth reading',
    empty: 'There is nothing else to read yet',
    sort: '-views',
    filters: "status: 'published'",
    with: "status: 'published', views: 40",
    count: 4,
    all: { path: 'discovery/guides/guide-index', label: 'All guides' },
  }),

  'saved/favourites-strip': collection({
    entity: 'listing',
    doc: 'What somebody saved, with today’s price.',
    title: 'Your favourites',
    empty: 'Press the heart on a listing, and it waits for you here',
    whenEmpty: 'hide',
    kept: {
      call: 'this.store.list()',
      arrange: KEEP_FOUR('SavedStore', 'toggle'),
    },
    all: { path: 'discovery/saved/favourites', label: 'All favourites' },
  }),
  'compare/compare-tray': counter({
    doc: 'How many somebody has put aside to compare, wherever they are in the market.',
    title: 'Side by side',
    counts: [
      {
        name: 'compared',
        label: 'To compare',
        icon: 'compare',
        path: 'discovery/compare/compare',
        signal: 'this.store.ids().length',
      },
    ],
    expected: {
      seed: '{}',
      arrange: `const kept = TestBed.inject(CompareStore);
    ['demo:1', 'demo:2'].forEach((id) => kept.add(id));`,
      counts: [2],
    },
  }),

  'deals/deal-of-the-day': dealOfTheDay,
  'deals/deal-countdown': dealCountdown,

  'trends/trending-now': collection({
    entity: 'category',
    doc: 'Where the most is happening.',
    title: 'Popular right now',
    empty: 'It is quiet at the moment',
    sort: '-listings',
    filters: "status: 'visible'",
    where: FILLED,
    with: "status: 'visible', listings: 7",
    as: 'list',
    designs: { list: CHARTS },
    moreTests: [LEAVES_OUT_EMPTY('TrendingNow')],
    all: { path: 'discovery/trends/trends', label: 'All trends' },
  }),
  'trends/price-index': chart({
    doc: 'How prices in this market moved, for people who can wait.',
    title: 'What things cost this year',
    measure: 'Usual price',
    axis: 'Month',
    unit: 'money',
    rowsLabel: 'Months',
    rows: [
      'January | 214',
      'February | 209',
      'March | 221',
      'April | 236',
      'May | 241',
      'June | 228',
    ],
  }),

  'events/upcoming-events': collection({
    entity: 'guide',
    doc: 'Meetings, courses and fairs around the market.',
    title: 'Coming up',
    empty: 'Nothing is planned at the moment',
    sort: 'startsAt',
    // Only what is still to come.
    filters:
      "kind: 'event', status: 'published', startsAt: `${toDay(new Date())}..`",
    with: "kind: 'event', status: 'published', startsAt: '2030-05-04T18:00:00Z'",
    count: 4,
    all: {
      path: 'discovery/events/event-calendar',
      label: 'The whole calendar',
    },
  }),
};
