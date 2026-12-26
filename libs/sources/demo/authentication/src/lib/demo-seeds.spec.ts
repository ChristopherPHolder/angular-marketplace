import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoArticleSource } from '@marketplace/sources/demo/article';
import { createDemoConversationSource } from '@marketplace/sources/demo/conversation';
import { createDemoGuideSource } from '@marketplace/sources/demo/guide';
import { createDemoListingSource } from '@marketplace/sources/demo/listing';
import { createDemoOrderSource } from '@marketplace/sources/demo/order';
import { createDemoReviewSource } from '@marketplace/sources/demo/review';
import { createDemoSellerSource } from '@marketplace/sources/demo/seller';
import { createDemoUserSource } from '@marketplace/sources/demo/user';
import { memoryStorage } from '@marketplace/toolkit/storage';
import { fixedClock } from '@marketplace/toolkit/testing';
import {
  type Seed,
  type Seeds,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';

const boats = mergeConfiguration({
  market: 'boats',
  currency: 'MXN',
  catalog: { boat: { label: 'Boat', attributes: [] } },
});

describe('a market with seeds', () => {
  it.effect(
    'starts with its own things, and nothing made up next to them',
    () =>
      Effect.gen(function* () {
        const connection = setup(boat);

        const listings = yield* createDemoListingSource(
          boats,
          connection,
        ).list();
        const sellers = yield* createDemoSellerSource(boats, connection).list();
        const guides = yield* createDemoGuideSource(boats, connection).list();
        const reviews = yield* createDemoReviewSource(boats, connection).list();

        expect(listings.items).toMatchObject([
          { title: 'Sloop', sellerName: 'The Pier', categoryName: 'Boats' },
        ]);
        expect(sellers.items).toMatchObject([
          { name: 'The Pier', userName: 'The Pier' },
        ]);
        expect(guides.total + reviews.total).toBe(0);
      }),
  );

  it.effect('lets people add to them, under a number nobody has', () =>
    Effect.gen(function* () {
      const source = createDemoListingSource(boats, setup(boat));
      const [{ id: _, ...sloop }] = (yield* source.list()).items;

      const { id } = yield* source.create({ ...sloop, title: 'Dinghy' });

      expect(id).toBe('demo:26871');
    }),
  );

  it('refuses a listing of a seller who isn’t there', () => {
    expect(() => setup({ ...boat, seller: 'empty' }).market(boats)).toThrow(
      'demo:26870 names demo:7',
    );
  });

  it.effect(
    'makes up what it is asked to, about the things that are there',
    () =>
      Effect.gen(function* () {
        const [sloop] = boat.listing;
        const listing = [1, 2, 3, 4, 5, 6].map((number) => ({
          ...sloop,
          id: `demo:${number}`,
        }));
        const connection = setup({ ...boat, listing, review: 'made-up' });

        const { items, total } = yield* createDemoReviewSource(
          boats,
          connection,
        ).list();

        expect(total).toBeGreaterThan(5);
        expect(items[0]).toMatchObject({
          listingName: 'Sloop',
          sellerName: 'The Pier',
        });
      }),
  );

  it.effect(
    'starts any other kind with what the market brought, names and all',
    () =>
      Effect.gen(function* () {
        const connection = setup({
          ...boat,
          user: [ada],
          conversation: [letter],
        });

        const { items } = yield* createDemoConversationSource(
          boats,
          connection,
        ).list();

        expect(items).toMatchObject([
          {
            startedByName: 'Ada Reed',
            withName: 'The Pier',
            listingName: 'Sloop',
            lastMessageAt: '2026-01-02T00:00:00.000Z',
          },
        ]);
      }),
  );

  it.effect('keeps what people changed about them', () =>
    Effect.gen(function* () {
      const storage = memoryStorage();
      const seeds = { ...boat, user: [ada], conversation: [letter] };
      const first = createDemoConversationSource(boats, setup(seeds, storage));
      yield* first.change('demo:1', { status: 'archived' });

      const later = createDemoConversationSource(boats, setup(seeds, storage));

      expect((yield* later.list()).items).toMatchObject([
        { status: 'archived', startedByName: 'Ada Reed' },
      ]);
    }),
  );

  it.effect(
    'leaves everything else made up when it only empties something',
    () =>
      Effect.gen(function* () {
        const connection = setup({ order: 'empty' });

        const orders = yield* createDemoOrderSource(boats, connection).list();
        const reviews = yield* createDemoReviewSource(boats, connection).list();
        const articles = yield* createDemoArticleSource(
          boats,
          connection,
        ).list();

        expect(orders.total).toBe(0);
        expect(reviews.total).toBeGreaterThan(20);
        expect(articles.total).toBeGreaterThan(0);
      }),
  );

  it.effect('knows the people it names next to those to sign in as', () =>
    Effect.gen(function* () {
      const users = createDemoUserSource(
        boats,
        setup({ ...boat, user: [ada] }),
      );

      const { items } = yield* users.list();

      expect(items.map(({ id }) => id).sort()).toEqual([
        'demo:1',
        'demo:1007',
        'demo:101',
        'demo:2',
        'demo:3',
      ]);
      expect(yield* users.find(['demo:101'])).toEqual([ada]);
    }),
  );

  it.effect('makes up a crowd next to its own sellers', () =>
    Effect.gen(function* () {
      const users = createDemoUserSource(
        boats,
        setup({ ...boat, user: 'made-up' }),
      );

      expect((yield* users.list()).total).toBe(81);
      expect(yield* users.find(['demo:1007'])).toMatchObject([
        { name: 'The Pier', status: 'active' },
      ]);
    }),
  );

  it('refuses somebody with the number of the people to sign in as', () => {
    const user = [{ ...ada, id: 'demo:2' }];

    expect(() => setup({ ...boat, user }).market(boats)).toThrow(
      'number your own from 101',
    );
  });

  it('says what is missing to make up listings', () => {
    expect(() =>
      setup({ ...boat, listing: 'made-up', category: 'empty' }).market(boats),
    ).toThrow('without a category for boat');
    expect(() =>
      setup({ ...boat, listing: 'made-up', seller: 'empty' }).market(boats),
    ).toThrow('without sellers');
  });
});

const ada = {
  id: 'demo:101',
  status: 'active',
  name: 'Ada Reed',
  email: 'ada@mail.invalid',
  role: 'member',
  language: 'en',
  verified: true,
  joinedAt: '2025-01-01T00:00:00.000Z',
};

const letter = {
  id: 'demo:1',
  status: 'open',
  kind: 'private',
  subject: 'The sloop',
  startedById: 'demo:101',
  withId: 'demo:1007',
  listingId: 'demo:26870',
  unread: 1,
  messages: [
    {
      id: '1',
      authorId: 'demo:101',
      text: 'Is it still there?',
      sentAt: '2026-01-02T00:00:00.000Z',
    },
  ],
};

const boat = {
  category: [{ id: 'demo:1', name: 'Boats', type: 'boat' }],
  seller: [
    {
      id: 'demo:7',
      userId: 'demo:1007',
      name: 'The Pier',
      status: 'active',
      kind: 'professional',
      specialties: [],
      city: 'Eastmere',
      rating: 0,
      reviews: 0,
      sales: 0,
      answersWithin: 24,
      verified: false,
      joinedAt: '2024-01-01T00:00:00.000Z',
    },
  ],
  listing: [
    {
      id: 'demo:26870',
      status: 'live',
      type: 'boat',
      title: 'Sloop',
      price: { amount: 27_000, currency: 'USD' },
      per: 'once',
      saleMode: 'fixed-price',
      sellerId: 'demo:7',
      categoryId: 'demo:1',
      attributes: {},
      pictures: [],
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { latitude: 44, longitude: -30 },
      },
      quantity: 1,
      reviews: 0,
      views: 3,
      favorites: 0,
      bids: 0,
      sponsored: false,
      publishedAt: '2026-01-01T00:00:00.000Z',
    },
  ],
};

function setup(
  kinds: Readonly<Record<string, Seed>>,
  storage = memoryStorage(),
) {
  const seeds: Seeds = { kinds };
  return createDemoConnection({
    firstDay: fixedClock().now(),
    storage,
    seedsOf: (market) => (market === 'boats' ? seeds : undefined),
  });
}
