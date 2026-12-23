import { Picture } from '@marketplace/core/media/util';
import { Listing } from '@marketplace/entities/listing/model';
import { fingerprintOf, pictureLikeness } from './fingerprint';
import { HOUSE_RULES_DEFAULTS } from './house-rules';
import { findLookAlikes } from './look-alikes';

const LISTING = createListing({
  id: 'demo:1',
  sellerId: 'demo:kicks',
  description: 'Barely used. We are moving and it has to find a new home.',
  pictures: [picture('a.jpg'), picture('b.jpg')],
});

describe(fingerprintOf, () => {
  it('stays the same when a picture gets darker', () => {
    const bright = pixels((x, y) => 60 + ((x * 37 + y * 53) % 180));
    const dark = bright.map((value) => value * 0.6);

    expect(pictureLikeness(fingerprintOf(bright), fingerprintOf(dark))).toBe(1);
  });

  it('is another one for another picture', () => {
    const one = fingerprintOf(pixels((x) => x * 20));
    const other = fingerprintOf(pixels((x) => 200 - x * 20 * (x % 3)));

    expect(pictureLikeness(one, other)).toBeLessThan(0.5);
  });

  it('says nothing about pictures with only one color', () => {
    const plain = fingerprintOf(pixels(() => 255));

    expect(pictureLikeness(plain, plain)).toBe(0);
  });
});

describe(findLookAlikes, () => {
  it('finds a picture somebody saved under another name', () => {
    const print = fingerprintOf(pixels((x, y) => (x * 37 + y * 53) % 200));
    const other = createListing({
      id: 'demo:2',
      sellerId: 'demo:other',
      description: 'Something else entirely, and nobody wrote it before.',
      pictures: [picture('x.jpg'), picture('stolen.jpg')],
    });

    const found = findLookAlikes(
      LISTING,
      [LISTING, other],
      HOUSE_RULES_DEFAULTS,
      new Map([
        ['b.jpg', print],
        ['stolen.jpg', print],
      ]),
    );

    expect(found).toMatchObject([
      {
        listing: { id: 'demo:2' },
        pictures: [{ mine: 1, theirs: 1, likeness: 1 }],
        isSameSeller: false,
      },
    ]);
  });

  it('finds the same words, and names strangers before the seller’s own', () => {
    const copy = { description: LISTING.description, pictures: [] };

    const found = findLookAlikes(
      LISTING,
      [
        createListing({ ...copy, id: 'demo:3', sellerId: 'demo:kicks' }),
        createListing({ ...copy, id: 'demo:4', sellerId: 'demo:other' }),
        createListing({ id: 'demo:5', description: 'Short' }),
      ],
      HOUSE_RULES_DEFAULTS,
      new Map(),
    );

    expect(found.map(({ listing }) => listing.id)).toEqual([
      'demo:4',
      'demo:3',
    ]);
  });
});

function picture(src: string): Picture {
  return { src, alt: '', width: 800, height: 600 };
}

function pixels(lightAt: (x: number, y: number) => number): number[] {
  return Array.from({ length: 72 }, (_, at) => {
    const light = lightAt(at % 9, Math.floor(at / 9));
    return [light, light, light, 255];
  }).flat();
}

function createListing(changes: Partial<Listing>): Listing {
  return {
    id: 'demo:1',
    status: 'live',
    type: 'item',
    title: 'Comet 3',
    price: { amount: 90, currency: 'EUR' },
    per: 'once',
    saleMode: 'fixed-price',
    sellerId: 'demo:kicks',
    sellerName: 'Kicks',
    categoryId: 'demo:1',
    categoryName: 'Sneakers',
    attributes: {},
    pictures: [],
    location: {
      city: 'Pellworth',
      country: 'DE',
      coordinates: { latitude: 0, longitude: 0 },
    },
    quantity: 1,
    reviews: 0,
    views: 0,
    favorites: 0,
    bids: 0,
    sponsored: false,
    publishedAt: '2026-03-09T12:00:00Z',
    ...changes,
  };
}
