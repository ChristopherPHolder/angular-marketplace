import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Project } from '@marketplace/entities/project/model';

/** Believable projects, the same every time. In a list every one is different. */
export const projectMother = motherOf<Project>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['done', 'planned', 'running', 'paused', 'cancelled'] as const,
    n,
  ),
  name: numbered(
    ['New store in Northfield', 'Winter campaign', 'Move the warehouse'],
    n,
  ),
  summary:
    n % 4 === 3
      ? undefined
      : pick(['Open before spring.', 'Without a day of standstill.'], n),
  ownerId: `demo:${(n % 7) + 1}`,
  ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  budget: euros(between(2000, 90000, n)),
  spent: euros(between(0, 90000, n)),
  progress: between(0, 100, n),
  startsAt: daysFromStart(between(-200, 0, n)),
  dueAt: daysFromStart(between(1, 200, n)),
}));
