import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';

/**
 * Believable runs, the same every time. Say only what the test is about:
 * `workflowRunMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const workflowRunMother = {
  build: (changes: Partial<WorkflowRun> = {}): WorkflowRun => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<WorkflowRun> = {},
  ): readonly WorkflowRun[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): WorkflowRun {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['done', 'running', 'waiting', 'failed', 'stopped'] as const,
      n,
    ),
    number: pick(['R-5001', 'R-5002'], n),
    workflowId: `demo:${(n % 7) + 1}`,
    workflowName: pick(
      [
        'Check large orders',
        'Reorder what runs low',
        'Thank a new customer',
        'Close the week',
      ],
      n,
    ),
    version: between(1, 6, n),
    startedBy: pick(
      ['order.placed', 'stock.low', 'claim.opened', 'schedule', 'by-hand'],
      n,
    ),
    startedById: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    startedByName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    aboutKind: n % 4 === 3 ? undefined : pick(['order', 'listing'], n),
    aboutId: n % 4 === 3 ? undefined : pick(['demo:1', 'demo:2'], n),
    aboutName: n % 4 === 3 ? undefined : pick(['A-10401', 'A-10402'], n),
    steps: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      stepId: pick(['start', 'check', 'task'], n),
      name: pick(
        ['An order was placed', 'Is it above the limit?', 'Hand out a task'],
        n,
      ),
      type: pick(['trigger', 'condition', 'action'], n),
      result: pick(['done', 'waiting', 'failed'], n),
      port: n % 4 === 3 ? undefined : pick(['yes', 'no', 'next'], n),
      startedAt: daysFromStart(between(-1, 0, n)),
      milliseconds: between(4, 900, n),
      attempts: between(1, 3, n),
      input: n % 4 === 3 ? undefined : { total: 640 },
      output: n % 4 === 3 ? undefined : { taskId: 'demo:4' },
      problem: n % 4 === 3 ? undefined : pick(['Nobody answered in time'], n),
    })),
    values: { total: 640 },
    isTest: n % 3 === 0,
    depth: between(0, 2, n),
    problem:
      n % 4 === 3 ? undefined : pick(['The step “Hand out a task” failed'], n),
    startedAt: daysFromStart(between(-9, 0, n)),
    resumeAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 2, n)),
    finishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
  };
}
