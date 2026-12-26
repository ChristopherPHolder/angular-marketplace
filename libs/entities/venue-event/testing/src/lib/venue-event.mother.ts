import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { VenueEvent } from '@marketplace/entities/venue-event/model';

/** Believable events, the same every time. In a list every one is different. */
export const venueEventMother = motherOf<VenueEvent>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['on-sale', 'draft', 'announced', 'paused', 'over', 'cancelled'] as const,
    n,
  ),
  title: numbered(['Low Tide', 'The Copper Row', 'A Winter’s Errand'], n),
  subtitle:
    n % 4 === 3
      ? undefined
      : pick(['Two voices and a cello', 'The whole new record'], n),
  kind: pick(
    ['concert', 'theatre', 'conference', 'fair', 'sport', 'party'] as const,
    n,
  ),
  venueId: `demo:${(n % 7) + 1}`,
  venueName: pick(['Tidewater Hall', 'Old Mint Theatre', 'Westbrook Dome'], n),
  managerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  managerName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  picture: n % 4 === 3 ? undefined : drawing(n),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          ['Doors open an hour before.', 'With a break of twenty minutes.'],
          n,
        ),
  doorsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 60, n)),
  startsAt: daysFromStart(between(1, 60, n)),
  endsAt: daysFromStart(between(61, 62, n)),
  fromAge: n % 4 === 3 ? undefined : between(6, 18, n),
  ticketsEach: between(2, 8, n),
  resaleLimit: between(100, 110, n),
  zones: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    id: pick(['front', 'back'], n),
    name: pick(['Front', 'Back'], n),
    color: pick(['1', '2'], n),
    price: euros(between(20, 90, n)),
    reduced: n % 4 === 3 ? undefined : euros(between(10, 19, n)),
    places: someOf(['A', 'S'], n),
    includes: n % 4 === 3 ? undefined : pick(['A drink in the break'], n),
  })),
  holds:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
          id: pick(['press', 'house'], n),
          name: pick(['Press', 'The house'], n),
          reason: pick(
            [
              'guests',
              'press',
              'technology',
              'sponsor',
              'sale',
              'other',
            ] as const,
            n,
          ),
          places: someOf(['A/1/1', 'A/1/2'], n),
          until: n % 4 === 3 ? undefined : daysFromStart(between(1, 5, n)),
          note: n % 4 === 3 ? undefined : pick(['They answer until Friday'], n),
        })),
  unavailable: someOf(['A/2/1', 'A/2/2'], n),
  left: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    partId: pick(['S'], n),
    places: between(3, 40, n),
  })),
  capacity: between(60, 900, n),
  sold: between(10, 600, n),
  inside: n % 4 === 3 ? undefined : between(0, 9, n),
  revenue: n % 4 === 3 ? undefined : euros(between(400, 20000, n)),
}));
