import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Shift } from '@marketplace/entities/shift/model';

/** Believable shifts, the same every time. In a list every one is different. */
export const shiftMother = motherOf<Shift>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['confirmed', 'open', 'planned', 'offered', 'done', 'cancelled'] as const,
    n,
  ),
  work: numbered(['Early shift', 'Late shift', 'Doors open'], n),
  team: pick(['counter', 'entrance', 'stage', 'service', 'office'] as const, n),
  userId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  userName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  storeName:
    n % 4 === 3
      ? undefined
      : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
  startsAt: daysFromStart(between(1, 14, n)),
  endsAt: daysFromStart(15),
  breakMinutes: between(30, 60, n),
  note:
    n % 4 === 3
      ? undefined
      : pick(
          ['The keys are at the gate.', 'Swap with me? I have a wedding.'],
          n,
        ),
}));
