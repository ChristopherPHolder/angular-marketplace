import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceSellerSource } from './create-partner-marketplace-seller-source';
import { toSeller } from './to-seller';

const theirs = {
  id: '7',
  status: 'open',
  name: 'Fennel & Finch',
  ownerRef: 'demo:7',
  ownerName: 'A name',
  shopType: 'business',
  logoUrl: '/pictures/7.jpg',
  coverUrl: '/pictures/7.jpg',
  story:
    'A family business since 1987. Everything is checked before it leaves.',
  strengths: ['Fast answers', 'Careful packing'],
  addressRef: 'demo:7',
  addressText: 'A name',
  town: 'Eastmere',
  stars: 4,
  starCount: 1,
  soldCount: 1,
  replyHours: 2,
  checked: true,
  since: 1773014400000,
} as const;
const ours = {
  id: 'partner-marketplace:7',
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
    expect(toSeller({ ...theirs, status: 'brand-new' }).status).toBe('pending');
  });
});

describe(createPartnerMarketplaceSellerSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('partner-marketplace:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'partner-marketplace:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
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
    ).rejects.toMatchObject({ status: 405 });
  });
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
  return createPartnerMarketplaceSellerSource(
    harbour,
    createPartnerMarketplaceConnection({ now: fixedClock().now }),
  );
}
