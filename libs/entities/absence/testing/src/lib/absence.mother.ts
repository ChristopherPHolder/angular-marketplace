import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Absence } from '@marketplace/entities/absence/model';

/** Believable absences, the same every time. In a list every one is different. */
export const absenceMother = motherOf<Absence>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['approved', 'asked', 'declined', 'withdrawn'] as const, n),
  summary: numbered(['Summer holiday', 'Flu', 'Moving house'], n),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  kind: pick(['holiday', 'sick', 'training', 'parental', 'unpaid'] as const, n),
  from: daysFromStart(between(1, 30, n)),
  until: daysFromStart(between(31, 40, n)),
  halfDay: n % 3 === 0,
  standInId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  standInName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  note:
    n % 4 === 3
      ? undefined
      : pick(
          ['I can be reached in an emergency.', 'The doctor’s note follows.'],
          n,
        ),
}));
