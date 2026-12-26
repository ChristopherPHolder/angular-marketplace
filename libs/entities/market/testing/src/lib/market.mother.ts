import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Market } from '@marketplace/entities/market/model';

/** Believable markets, the same every time. In a list every one is different. */
export const marketMother = motherOf<Market>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['live', 'draft', 'maintenance', 'closed'] as const, n),
  name: numbered(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
  clientId: `demo:${(n % 7) + 1}`,
  clientName: pick(['Alder Group', 'Fennel & Finch', 'Lumen Trade'], n),
  address: pick(['alder-homes.invalid', 'orbit.invalid'], n),
  logo: n % 4 === 3 ? undefined : drawing(n),
  claim:
    n % 4 === 3
      ? undefined
      : pick(
          ['Good things from people nearby.', 'Everything has a second life.'],
          n,
        ),
  country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
  language: pick(['en', 'de', 'es'], n),
  currency: pick(['EUR', 'CHF'], n),
  blueprint: pick(['Goods', 'Homes', 'Rentals'], n),
  modules: someOf(
    ['purchase/bag', 'purchase/offers', 'listing/reviews', 'search/map-search'],
    n,
  ),
  listings: between(40, 90000, n),
  version: between(1, 60, n),
  publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-90, 0, n)),
}));
