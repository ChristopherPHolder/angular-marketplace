import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Workflow } from '@marketplace/entities/workflow/model';

/** Believable workflows, the same every time. In a list every one is different. */
export const workflowMother = motherOf<Workflow>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['on', 'draft', 'paused', 'archived'] as const, n),
  name: numbered(
    [
      'Check large orders',
      'Reorder what runs low',
      'Thank a new customer',
      'Close the week',
    ],
    n,
  ),
  kind: pick(
    ['flow', 'approval', 'table', 'data-flow', 'assistant'] as const,
    n,
  ),
  purpose:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Somebody looks at every order above a limit.',
            'Nobody has to watch the shelves.',
          ],
          n,
        ),
  team: pick(['orders', 'stock', 'customers', 'money', 'content'] as const, n),
  ownerId: `demo:${(n % 7) + 1}`,
  ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  trigger:
    n % 4 === 3
      ? undefined
      : pick(
          ['order.placed', 'stock.low', 'claim.opened', 'schedule', 'by-hand'],
          n,
        ),
  definition: { steps: [], links: [] },
  limitPerHour: between(10, 200, n),
  minutesSaved: between(1, 30, n),
  version: between(1, 6, n),
  versions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    number: between(1, 6, n),
    note: pick(['The first one', 'A higher limit', 'Asks the manager, too'], n),
    publishedById: `demo:${(n % 7) + 1}`,
    publishedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    publishedAt: daysFromStart(between(-200, 0, n)),
    definition: { steps: [], links: [] },
  })),
  runs: between(0, 900, n),
  successRate: between(70, 100, n),
  lastRunAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
  updatedAt: daysFromStart(between(-90, 0, n)),
}));
