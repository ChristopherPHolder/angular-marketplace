import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Document } from '@marketplace/entities/document/model';

/** Believable documents, the same every time. In a list every one is different. */
export const documentMother = motherOf<Document>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['final', 'draft', 'review', 'expired', 'archived', 'deleted'] as const,
    n,
  ),
  title: numbered(
    [
      'Rental contract',
      'Our year',
      'How we handle returns',
      'Certificate of conformity',
    ],
    n,
  ),
  number: pick(['D-2001', 'D-2002'], n),
  kind: pick(
    [
      'contract',
      'certificate',
      'policy',
      'handbook',
      'record',
      'report',
    ] as const,
    n,
  ),
  visibility:
    n % 4 === 3
      ? undefined
      : pick(['certain', 'company', 'signed-in', 'everyone'] as const, n),
  readerIds:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 2 }, (_, index) => `demo:${n + index + 1}`),
  summary:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Prices are fixed for a year.',
            'What to do when a parcel comes back.',
          ],
          n,
        ),
  text:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Both sides can end this with three months’ notice.',
            'Check it, grade it and put it back.',
          ],
          n,
        ),
  fileName:
    n % 4 === 3 ? undefined : pick(['contract-2026.pdf', 'certificate.pdf'], n),
  aboutKind:
    n % 4 === 3
      ? undefined
      : pick(['item', 'company', 'user', 'store'] as const, n),
  aboutId: n % 4 === 3 ? undefined : pick(['demo:1', 'demo:2'], n),
  aboutName:
    n % 4 === 3
      ? undefined
      : pick(['A-10401', 'Calder Schools', 'Eastmere'], n),
  ownerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  ownerName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  version: between(1, 6, n),
  amount: n % 4 === 3 ? undefined : euros(between(200, 40000, n)),
  startsAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, -30, n)),
  endsAt: n % 4 === 3 ? undefined : daysFromStart(between(10, 300, n)),
  keepUntil: n % 4 === 3 ? undefined : daysFromStart(between(400, 3000, n)),
  confirmedByIds: Array.from(
    { length: 3 },
    (_, index) => `demo:${n + index + 1}`,
  ),
  updatedAt: daysFromStart(between(-200, 0, n)),
}));
