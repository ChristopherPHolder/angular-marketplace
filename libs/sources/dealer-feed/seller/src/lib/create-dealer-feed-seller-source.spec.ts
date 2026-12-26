import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDealerFeedConnection } from '@marketplace/sources/dealer-feed/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDealerFeedSellerSource } from './create-dealer-feed-seller-source';
import { toSeller } from './to-seller';

const theirs = {
  id: '7',
  STATUS: 'OPEN',
  DEALER_NAME: 'Fennel & Finch',
  CONTACT_NO: 'demo:7',
  CONTACT_NAME: 'A name',
  DEALER_TYPE: 'DEALER',
  LOGO: '/pictures/7.jpg',
  COVER: '/pictures/7.jpg',
  TEXT: 'A family business since 1987. Everything is checked before it leaves.',
  SERVICES: 'Fast answers|Careful packing',
  ADDRESS_NO: 'demo:7',
  ADDRESS_TEXT: 'A name',
  CITY: 'Eastmere',
  STARS: '4',
  STAR_COUNT: '1',
  SOLD: '1',
  REPLY_HOURS: '2',
  CHECKED: 'Y',
  DEALER_SINCE: '09.03.2026',
} as const;
const ours = {
  id: 'dealer-feed:7',
  status: 'active',
  name: 'Fennel & Finch',
  userId: 'demo:7',
  userName: 'A name',
  kind: 'professional',
  logo: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
  cover: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
  about:
    'A family business since 1987. Everything is checked before it leaves.',
  specialties: ['Fast answers', 'Careful packing'],
  addressId: 'demo:7',
  addressName: 'A name',
  city: 'Eastmere',
  rating: 4,
  reviews: 1,
  sales: 1,
  answersWithin: 2,
  verified: true,
  joinedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toSeller, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toSeller(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toSeller({ ...theirs, STATUS: 'brand-new' }).status).toBe('pending');
  });
});

describe(createDealerFeedSellerSource, () => {
  it.effect('has what is there, under ids that name the source', () =>
    Effect.gen(function* () {
      const { items, total } = yield* setup().list({ pageSize: 100 });

      expect(total).toBeGreaterThan(4);
      expect(items.filter(({ id }) => !id.startsWith('dealer-feed:'))).toEqual(
        [],
      );
    }),
  );

  it.effect(
    'finds them in the order asked for, and leaves out what is missing',
    () =>
      Effect.gen(function* () {
        const source = setup();
        const {
          items: [first, second],
        } = yield* source.list();

        const found = yield* source.find([
          second.id,
          'dealer-feed:nothing',
          first.id,
        ]);

        expect(found).toEqual([second, first]);
      }),
  );

  it.effect('says what it can’t do, and refuses it', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(source.cannot).toEqual(['create', 'change', 'remove']);
      expect(
        yield* Effect.flip(
          source.create({
            status: 'active',
            name: 'Fennel & Finch',
            userId: 'demo:7',
            kind: 'professional',
            logo: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
            cover: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
            about:
              'A family business since 1987. Everything is checked before it leaves.',
            specialties: ['Fast answers', 'Careful packing'],
            addressId: 'demo:7',
            city: 'Eastmere',
          }),
        ),
      ).toMatchObject({ _tag: 'NotPossible' });
    }),
  );
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createDealerFeedSellerSource(
    harbour,
    createDealerFeedConnection({ now: fixedClock().now }),
  );
}
