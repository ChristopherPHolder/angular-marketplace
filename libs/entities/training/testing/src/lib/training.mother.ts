import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Training } from '@marketplace/entities/training/model';

/** Believable trainings, the same every time. In a list every one is different. */
export const trainingMother = motherOf<Training>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['passed', 'open', 'booked'] as const, n),
  title: numbered(['Fire safety', 'First aid', 'At the till'], n),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  topic: pick(['safety', 'sales', 'driving', 'law'] as const, n),
  trainer: n % 4 === 3 ? undefined : pick(['Ada Field', 'Harbour Academy'], n),
  picture: n % 4 === 3 ? undefined : drawing(n),
  hours: between(1, 16, n),
  required: n % 3 === 0,
  dueAt: daysFromStart(between(-30, 90, n)),
  passedAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, 0, n)),
  validMonths: between(6, 36, n),
}));
