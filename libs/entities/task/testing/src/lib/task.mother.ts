import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Task } from '@marketplace/entities/task/model';

/** Believable tasks, the same every time. In a list every one is different. */
export const taskMother = motherOf<Task>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['done', 'open', 'doing', 'waiting', 'cancelled'] as const, n),
  title: numbered(
    [
      'Read the summer page',
      'Set up the stage',
      'Call somebody back',
      'Check the fire exits',
    ],
    n,
  ),
  kind: pick(
    [
      'approve',
      'check',
      'prepare',
      'follow-up',
      'maintenance',
      'other',
    ] as const,
    n,
  ),
  note:
    n % 4 === 3
      ? undefined
      : pick(
          ['This can wait until Friday.', 'Ask before you change anything.'],
          n,
        ),
  priority: pick(['low', 'normal', 'high'] as const, n),
  assigneeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  assigneeName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  createdById: `demo:${(n % 7) + 1}`,
  createdByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  aboutKind:
    n % 4 === 3
      ? undefined
      : pick(
          ['order', 'listing', 'item', 'user', 'store', 'venue-event'] as const,
          n,
        ),
  aboutId: n % 4 === 3 ? undefined : pick(['demo:1', 'demo:2'], n),
  aboutName:
    n % 4 === 3 ? undefined : pick(['A-10401', 'Harbour lamp', 'Eastmere'], n),
  steps: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    text: pick(
      ['Read it once', 'Look at the pictures', 'Write down what is missing'],
      n,
    ),
    done: n % 3 === 0,
  })),
  dueAt: daysFromStart(between(-3, 14, n)),
  createdAt: daysFromStart(between(-20, -4, n)),
  finishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-3, 0, n)),
}));
