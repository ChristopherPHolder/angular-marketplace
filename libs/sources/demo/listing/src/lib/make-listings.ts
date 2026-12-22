import type {
  Chance,
  DemoMarket,
  WorldListing,
} from '@marketplace/sources/demo/connection';

import type { Listing } from '@marketplace/entities/listing/model';
import type { Coordinates } from '@marketplace/toolkit/geometry';

/** Without what is worked out each time: names that follow from the rest. */
export type ListingRecord = Omit<Listing, 'sellerName' | 'categoryName'>;

const near = (
  { latitude, longitude }: Coordinates,
  chance: Chance,
): Coordinates => ({
  latitude: latitude + chance.between(-90, 90) / 1_500,
  longitude: longitude + chance.between(-90, 90) / 1_500,
});

const OPENINGS = {
  thing: [
    'Bought new and looked after ever since.',
    'Moving to a smaller place, so this has to go.',
    'Checked and cleaned last week.',
    'One of the last ones of its kind.',
  ],
  place: [
    'Quiet, bright and five minutes from the station.',
    'Newly painted, with a view over the rooftops.',
    'In a small building with friendly neighbours.',
  ],
  service: [
    'Small groups and plenty of time for questions.',
    'More than ten years of practice, and still curious.',
    'Tell us what you need and we find a date.',
  ],
};
const ENDINGS = [
  'Questions are welcome, we usually answer the same day.',
  'Have a look at the pictures, they show everything.',
  'Come and see it before you decide.',
];

/** Two or three sentences that fit what is sold. */
function describe(
  { title, goods, city }: WorldListing,
  chance: Chance,
): string {
  return [
    `${title}. ${chance.pick(OPENINGS[goods.nature])}`,
    chance.happens(0.6) ? `You find it in ${city.name}.` : '',
    chance.pick(ENDINGS),
  ]
    .filter(Boolean)
    .join(' ');
}

/** Listings on the first day, the same ones every time the server starts. */
export function makeListings(
  demo: DemoMarket,
  chance: Chance,
): readonly ListingRecord[] {
  return demo.world.listings.map((listing, index) => {
    const {
      id,
      type,
      title,
      price,
      per,
      saleMode,
      sellerId,
      categoryId,
      attributes,
      pictures,
      city,
      publishedAt,
    } = listing;
    const status = chance.weighted({
      live: 40,
      reserved: 2,
      paused: 2,
      sold: 4,
      draft: 2,
      review: 2,
      expired: 1,
      rejected: 1,
    });
    const isAuction = saleMode === 'auction';
    const isReduced = !isAuction && chance.happens(0.2);
    return {
      id,
      status,
      type,
      title,
      price,
      per,
      saleMode,
      sellerId,
      categoryId,
      attributes,
      pictures,
      publishedAt,
      description: describe(listing, chance),
      previousPrice: isReduced
        ? demo.money(Math.ceil(price.amount * (1.08 + chance.next() * 0.2)))
        : undefined,
      location: {
        city: city.name,
        country: city.country,
        coordinates: near(city.coordinates, chance),
      },
      quantity:
        status === 'sold'
          ? 0
          : price.amount < 200 && per === 'once'
            ? chance.between(1, 12)
            : 1,
      rating: chance.happens(0.5) ? chance.between(32, 50) / 10 : undefined,
      reviews: Math.round(chance.mostlyLow(0, 60)),
      views: Math.round(chance.mostlyLow(8, 6_000)),
      favorites: Math.round(chance.mostlyLow(0, 260)),
      bids: isAuction ? chance.between(0, 24) : 0,
      endsAt: isAuction ? demo.at(0.1 + chance.mostlyLow(0, 12)) : undefined,
      sponsored: index % 11 === 4,
    };
  });
}
