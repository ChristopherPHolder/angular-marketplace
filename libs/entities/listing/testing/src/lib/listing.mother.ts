import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Listing } from '@marketplace/entities/listing/model';

/** Believable listings, the same every time. In a list every one is different. */
export const listingMother = motherOf<Listing>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'live',
      'draft',
      'review',
      'reserved',
      'paused',
      'sold',
      'expired',
      'rejected',
    ] as const,
    n,
  ),
  type: pick(['item'], n),
  title: numbered(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'In very good condition and used with care. Everything shown is included.',
            'Barely used. We are moving and it has to find a new home.',
            'Checked by us and ready to go. Ask anything you want to know.',
          ],
          n,
        ),
  price: euros(between(20, 900, n)),
  previousPrice: n % 4 === 3 ? undefined : euros(between(900, 1300, n)),
  per: pick(
    ['once', 'hour', 'night', 'week', 'month', 'year', 'kilogram'] as const,
    n,
  ),
  saleMode: pick(
    [
      'fixed-price',
      'offers',
      'auction',
      'rental',
      'booking',
      'contact',
    ] as const,
    n,
  ),
  sellerId: `demo:${(n % 7) + 1}`,
  sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  categoryId: `demo:${(n % 7) + 1}`,
  categoryName: pick(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
  attributes: {
    color: pick(['Red', 'Blue', 'Green'], n),
    size: between(1, 60, n),
  },
  pictures: Array.from({ length: 3 }, (_, index) => drawing(n + index)),
  videoAddress: n % 4 === 3 ? undefined : pick(['/media/tour.mp4'], n),
  location: {
    city: pick(
      [
        'Eastmere',
        'Northfield',
        'Lindenau',
        'Port Alder',
        'Westbrook',
        'Rivermouth',
        'Hollowdale',
        'Saint Orla',
      ],
      n,
    ),
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    coordinates: { latitude: 40 + n / 100, longitude: -30 - n / 100 },
  },
  quantity: between(1, 12, n),
  rating: n % 4 === 3 ? undefined : between(3, 5, n, 1),
  reviews: between(0, 120, n),
  views: between(4, 6000, n),
  favorites: between(0, 300, n),
  bids: between(0, 24, n),
  endsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 12, n)),
  sponsored: n % 3 === 0,
  publishedAt: daysFromStart(between(-120, 0, n)),
}));
