import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Seller } from '@marketplace/entities/seller/model';

/** Believable sellers, the same every time. In a list every one is different. */
export const sellerMother = motherOf<Seller>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['active', 'pending', 'away', 'blocked', 'closed'] as const, n),
  name: numbered(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  kind: pick(['private', 'professional'] as const, n),
  logo: n % 4 === 3 ? undefined : drawing(n),
  cover: n % 4 === 3 ? undefined : drawing(n),
  about:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'A family business since 1987. Everything is checked before it leaves.',
            'Small, careful and quick to answer.',
          ],
          n,
        ),
  specialties: someOf(
    [
      'Fast answers',
      'Careful packing',
      'Rare pieces',
      'Repairs',
      'Home delivery',
    ],
    n,
  ),
  featuredIds:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
  legalName:
    n % 4 === 3 ? undefined : pick(['Harbour Supply Ltd', 'Orrin Trading'], n),
  registrationNumber:
    n % 4 === 3 ? undefined : pick(['HR 20418', 'FN 77120'], n),
  contactEmail:
    n % 4 === 3
      ? undefined
      : pick(['hello@harbour.invalid', 'shop@orrin.invalid'], n),
  contactPhone:
    n % 4 === 3 ? undefined : pick(['+43 1 5550143', '+49 30 5550172'], n),
  addressId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  addressName:
    n % 4 === 3
      ? undefined
      : pick(
          [
            '12 Harbour Street',
            '4 Mill Lane',
            '88 Orchard Road',
            '31 Station Square',
          ],
          n,
        ),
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
  rating: between(3.4, 5, n, 1),
  reviews: between(0, 800, n),
  sales: between(0, 4000, n),
  answersWithin: between(1, 48, n),
  verified: n % 3 === 0,
  joinedAt: daysFromStart(between(-2500, 0, n)),
}));
