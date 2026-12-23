import type { FlowStep } from '@marketplace/automation/workflows/util';

/** What the specs in here let run. */
export const order = (more: object = {}) => ({
  number: 'A-1',
  status: 'placed',
  buyerId: 'ada',
  total: { amount: 640 },
  ...more,
});

export function step(
  id: string,
  type: FlowStep['type'],
  uses?: string,
  settings: FlowStep['settings'] = {},
): FlowStep {
  return { id, type, uses, settings, x: 0, y: 0 };
}
export const trigger = (topic: string) => step('s1', 'trigger', topic);
export const handOut = (id: string, title = 'Look at {number}') =>
  step(id, 'action', 'task.start', {
    title,
    kind: 'other',
    priority: 'low',
    dueInDays: 1,
  });

/** Its steps one after the other, as long as `ports` doesn't say otherwise. */
export function workflow(
  steps: readonly FlowStep[],
  ports: Readonly<Record<string, string>> = {},
) {
  const links = steps.slice(1).map(({ id: to }, index) => {
    const { id: from } = steps[index];
    return { from, port: ports[from] ?? 'next', to };
  });
  const definition = { steps, links };
  return {
    name: 'A workflow',
    kind: 'flow',
    status: 'on',
    ownerId: 'noor',
    limitPerHour: 50,
    runs: 0,
    successRate: 0,
    version: 1,
    versions: [
      {
        number: 1,
        note: '',
        publishedById: 'noor',
        publishedByName: 'Noor',
        publishedAt: '',
        definition,
      },
    ],
    definition,
  };
}

export const aboveFiveHundred = () =>
  workflow(
    [
      trigger('order.placed'),
      step('s2', 'condition', undefined, {
        match: 'all',
        rules: [{ field: 'total', is: 'more', value: 500 }],
      }),
      handOut('s3'),
    ],
    { s2: 'yes' },
  );

/** The chain is another workflow. */
export const asksFirst = (chainId = 'workflow-1') =>
  workflow(
    [
      trigger('order.placed'),
      step('s2', 'approval', undefined, { chainId }),
      handOut('s3'),
    ],
    { s2: 'approved' },
  );

export function chain() {
  const levels = [
    {
      id: 'l1',
      name: 'Desk',
      people: ['noor', 'milo'],
      need: 'all',
      hours: 24,
      silence: 'remind',
    },
  ];
  const definition = { levels, standIns: {}, ownRequests: 'never' };
  const { versions, ...rest } = workflow([]);
  return {
    ...rest,
    kind: 'approval',
    definition,
    versions: [{ ...versions[0], definition }],
  };
}
