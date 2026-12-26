import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Quote } from '@marketplace/entities/quote/model';

/** Believable quotes, the same every time. In a list every one is different. */
export const quoteMother = motherOf<Quote>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['accepted', 'requested', 'offered', 'declined', 'expired'] as const,
    n,
  ),
  title: numbered(
    ['Loan over 36 months', 'Full cover', 'Door to door', 'Inspection on site'],
    n,
  ),
  provider: pick(['Fairlane Finance', 'Calm Cover', 'Heavy Haul'], n),
  kind: pick(
    [
      'loan',
      'insurance',
      'transport',
      'inspection',
      'valuation',
      'paperwork',
    ] as const,
    n,
  ),
  customerId: `demo:${(n % 7) + 1}`,
  customerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  listingName:
    n % 4 === 3
      ? undefined
      : pick(
          ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
          n,
        ),
  total: euros(between(40, 6000, n)),
  monthly: n % 4 === 3 ? undefined : euros(between(9, 300, n)),
  interest: n % 4 === 3 ? undefined : between(1, 9, n),
  months: n % 4 === 3 ? undefined : between(6, 72, n),
  includes: someOf(
    ['Pickup', 'Insurance', 'A written report', 'Cancel any time'],
    n,
  ),
  conditions:
    n % 4 === 3
      ? undefined
      : pick(['Subject to a short check.', 'Valid within the country.'], n),
  createdAt: daysFromStart(between(-20, 0, n)),
  validUntil: daysFromStart(between(1, 30, n)),
}));
