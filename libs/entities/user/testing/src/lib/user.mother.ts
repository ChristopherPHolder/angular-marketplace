import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { User } from '@marketplace/entities/user/model';

/** Believable people, the same every time. In a list every one is different. */
export const userMother = motherOf<User>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['active', 'invited', 'blocked', 'closed'] as const, n),
  name: numbered(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  email:
    n % 4 === 3
      ? undefined
      : pick(['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'], n),
  phone: n % 4 === 3 ? undefined : pick(['+00 555 0101', '+00 555 0144'], n),
  picture: n % 4 === 3 ? undefined : drawing(n),
  role: pick(['member', 'seller', 'staff'] as const, n),
  city:
    n % 4 === 3
      ? undefined
      : pick(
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
  language: pick(['en', 'de', 'es'], n),
  about:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Collects old maps and answers within a day.',
            'Looking for things that last.',
            'Weekend tinkerer with too many projects.',
          ],
          n,
        ),
  verified: n % 3 === 0,
  purchases: n % 4 === 3 ? undefined : between(0, 40, n),
  joinedAt: daysFromStart(between(-1500, 0, n)),
  lastSeenAt: n % 4 === 3 ? undefined : daysFromStart(between(-30, 0, n)),
}));
