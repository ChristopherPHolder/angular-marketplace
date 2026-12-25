import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { TimeEntry } from '@marketplace/entities/time-entry/model';

/** Believable time entries, the same every time. In a list every one is different. */
export const timeEntryMother = motherOf<TimeEntry>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['approved', 'running', 'recorded', 'rejected'] as const, n),
  work: numbered(['Counter', 'Packing orders', 'Stock count'], n),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  startedAt: daysFromStart(between(-14, 0, n)),
  endedAt: n % 4 === 3 ? undefined : daysFromStart(between(-14, 0, n)),
  breakMinutes: between(0, 45, n),
  source: pick(['clock', 'phone', 'hand'] as const, n),
  note:
    n % 4 === 3
      ? undefined
      : pick(['Forgot to clock out.', 'Stayed for a late delivery.'], n),
}));
