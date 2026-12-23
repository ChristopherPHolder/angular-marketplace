import {
  ShopfrontAnswers,
  shopfrontChanges,
  shopfrontGaps,
  shopfrontShare,
} from './shopfront';

const picture = { src: '/shop.jpg', alt: '', width: 10, height: 10 };
const shop: ShopfrontAnswers = {
  name: 'Harbour Supply',
  city: 'Eastmere',
  about:
    'A family business since 1987. Everything is checked before it leaves the house.',
  specialties: ['Repairs'],
  logo: picture,
  cover: picture,
  featuredIds: ['demo:1'],
};

describe(shopfrontGaps, () => {
  it('has nothing to say about a full shopfront', () => {
    expect(shopfrontGaps(shop)).toEqual([]);
    expect(shopfrontShare(shop)).toBe(1);
  });

  it('names what buyers miss, pictures first', () => {
    const empty = {
      ...shop,
      logo: undefined,
      about: 'Hello.',
      featuredIds: [],
    };

    expect(shopfrontGaps(empty).map(({ part }) => part)).toEqual([
      'logo',
      'about',
      'featuredIds',
    ]);
    expect(shopfrontShare(empty)).toBeCloseTo(0.4);
  });
});

describe(shopfrontChanges, () => {
  it('sends only what is different', () => {
    expect(
      shopfrontChanges(shop, {
        ...shop,
        city: 'Northfield',
        specialties: ['Repairs'],
        featuredIds: ['demo:2', 'demo:1'],
      }),
    ).toEqual({ city: 'Northfield', featuredIds: ['demo:2', 'demo:1'] });
    expect(shopfrontChanges(shop, shop)).toEqual({});
  });
});
