import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Store } from '@marketplace/entities/store/model';

/** Believable stores, the same every time. In a list every one is different. */
export const storeMother = motherOf<Store>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['open', 'planned', 'on-a-break', 'closed'] as const, n),
  name: numbered(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
  picture: n % 4 === 3 ? undefined : drawing(n),
  managerId: `demo:${(n % 7) + 1}`,
  managerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  street: pick(['12 Harbour Street', '4 Mill Lane'], n),
  postalCode: pick(['10200', '44010'], n),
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
  phone: pick(['+00 555 0151', '+00 555 0152'], n),
  coordinates: { latitude: 40 + n / 100, longitude: -30 - n / 100 },
  hours: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    weekday: between(1, 6, n),
    opens: pick(['09:00', '10:00'], n),
    closes: pick(['18:00', '19:00'], n),
  })),
  closures: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    from: pick(['2026-12-24', '2026-01-02'], n),
    until: n % 4 === 3 ? undefined : pick(['2026-12-26', '2026-01-03'], n),
    reason: pick(['Holidays', 'Stocktaking'], n),
  })),
  timeZone: pick(['Europe/Vienna', 'Europe/Madrid'], n),
  services: someOf(
    ['Pick up orders', 'Return things', 'Repairs', 'Trade in'],
    n,
  ),
  area: between(60, 900, n),
  note:
    n % 4 === 3
      ? undefined
      : pick(['The entrance is in the yard.', 'Parking behind the house.'], n),
  openedAt: n % 4 === 3 ? undefined : daysFromStart(between(-3000, 0, n)),
}));
