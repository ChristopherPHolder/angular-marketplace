import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { MadeUpWorld } from './made-up-world';
import { MOST_IN_A_ROW, WorkflowRunner } from './workflow-runner';

const EVERYTHING = [
  'staff.tasks.manage',
  'operations.order-admin.manage',
  'operations.support-desk.manage',
  'studio.broadcasts.manage',
  'automation.workflows.manage',
];

describe(WorkflowRunner, () => {
  it('goes the way the order says, and remembers each step', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', aboveFiveHundred());

    world.add('order', order({ total: { amount: 640 } }));
    await world.calm();

    expect(world.of('task')).toMatchObject([
      { title: 'Look at A-1', createdById: 'noor', aboutId: 'order-1' },
    ]);
    expect(runs()).toMatchObject([
      {
        status: 'done',
        startedBy: 'order.placed',
        aboutName: 'A-1',
        steps: [
          { stepId: 's1', port: 'next' },
          { stepId: 's2', port: 'yes' },
          { stepId: 's3', port: 'next', input: { title: 'Look at A-1' } },
        ],
      },
    ]);
    expect(world.of('workflow')[0]).toMatchObject({
      runs: 1,
      successRate: 100,
    });
  });

  it('does nothing for an order below the limit', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', aboveFiveHundred());

    world.add('order', order({ total: { amount: 40 } }));
    await world.calm();

    expect(runs()).toMatchObject([{ status: 'done' }]);
    expect(world.of('task')).toEqual([]);
  });

  it('may only do what whoever looks after it may do, at that moment', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', aboveFiveHundred());
    world.people.set('noor', { id: 'noor', name: 'Noor', permissions: [] });

    world.add('order', order());
    await world.calm();

    expect(world.of('task')).toEqual([]);
    expect(runs()).toMatchObject([
      {
        status: 'failed',
        problem: 'Whoever looks after this workflow may not do that',
      },
    ]);
    expect(world.told).toMatchObject([
      { to: 'noor', message: { topic: 'workflow.failed' } },
    ]);
  });

  it('tries again when something doesn’t answer, and hides what it said', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', aboveFiveHundred());
    let calls = 0;
    world.before = (kind) => {
      if (kind === 'task' && ++calls < 6) throw new Error('10.0.0.4 refused');
    };

    world.add('order', order());
    await world.calm();

    expect(calls).toBe(3);
    expect(runs()[0]).toMatchObject({
      status: 'failed',
      problem: 'The other side didn’t answer',
    });
    expect(JSON.stringify(runs())).not.toContain('10.0.0.4');
  });

  it('goes on where it failed when somebody tries again', async () => {
    const { world, runner, runs } = setUpRunner();
    world.add('workflow', aboveFiveHundred());
    world.before = (kind) => {
      if (kind === 'task') throw new Error('Nobody there');
    };
    world.add('order', order());
    await world.calm();
    world.before = () => undefined;

    await runner.retry(runs()[0].id);

    expect(runs()[0].status).toBe('done');
    expect(runs()[0].steps.map(({ stepId }) => stepId)).toEqual([
      's1',
      's2',
      's3',
    ]);
    expect(world.of('task')).toHaveLength(1);
    await expect(runner.retry(runs()[0].id)).rejects.toThrow(
      'Only what failed',
    );
  });

  it('stops when it runs too often within an hour, and says so once', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', { ...aboveFiveHundred(), limitPerHour: 2 });

    for (let count = 0; count < 5; count++) world.add('order', order());
    await world.calm();

    expect(runs().map(({ status }) => status)).toEqual([
      'done',
      'done',
      'stopped',
    ]);
    expect(world.told).toHaveLength(1);
    world.later(2);
    world.add('order', order());
    await world.calm();
    expect(runs()).toHaveLength(4);
  });

  it('doesn’t go round in circles when workflows start each other', async () => {
    const { world, runs } = setUpRunner();
    // It opens a case for a case, which no editor would let through.
    world.add(
      'workflow',
      workflow([
        trigger('case.opened'),
        step('s2', 'action', 'case.open', {
          subject: 'Again',
          text: '…',
          priority: 'low',
        }),
      ]),
    );

    world.add('case', { subject: 'Help', openedById: 'ada' });
    await world.calm();

    expect(runs()).toHaveLength(MOST_IN_A_ROW + 1);
    expect(runs().at(-1)).toMatchObject({
      status: 'stopped',
      problem: 'Workflows started each other too often',
    });
  });

  it('waits, and goes on when it is time', async () => {
    const { world, runner, runs } = setUpRunner();
    world.add(
      'workflow',
      workflow([
        trigger('order.placed'),
        step('s2', 'wait', undefined, { amount: 2, unit: 'days' }),
        handOut('s3'),
      ]),
    );
    world.add('order', order());
    await world.calm();

    world.later(47);
    await runner.look();
    expect(runs()[0]).toMatchObject({
      status: 'waiting',
      resumeAt: '2026-03-11T12:00:00.000Z',
    });
    world.later(1);
    await runner.look();

    expect(runs()[0].status).toBe('done');
    expect(world.of('task')).toHaveLength(1);
  });

  it('goes on at once when what it waits for happens to the same order', async () => {
    const { world, runs } = setUpRunner();
    world.add(
      'workflow',
      workflow([
        trigger('order.placed'),
        step('s2', 'wait', undefined, {
          for: 'topic',
          topic: 'order.shipped',
          amount: 9,
          unit: 'days',
        }),
        handOut('s3'),
      ]),
    );
    world.add('order', order());
    world.add('order', order());
    await world.calm();

    await world.items.change('order', 'order-2', { status: 'shipped' });
    await world.calm();

    expect(runs().map(({ status }) => status)).toEqual(['waiting', 'done']);
  });

  it('starts by the clock, once', async () => {
    const { world, runner, runs } = setUpRunner();
    world.add(
      'workflow',
      workflow([
        step('s1', 'trigger', 'schedule', {
          every: 'day',
          interval: 1,
          at: '08:00',
          timeZone: 'UTC',
          from: '2026-01-01',
        }),
        handOut('s2', 'Water the plants'),
      ]),
    );

    world.later(19);
    await runner.look();
    expect(runs()).toHaveLength(0);
    world.later(1);
    await runner.look();
    await runner.look();

    expect(runs()).toMatchObject([{ status: 'done', startedBy: 'schedule' }]);
  });

  it('keeps to what was published when a run began', async () => {
    const { world, runner, runs } = setUpRunner();
    const { id, versions } = world.add(
      'workflow',
      workflow([
        trigger('order.placed'),
        step('s2', 'wait', undefined, { amount: 1, unit: 'days' }),
        handOut('s3', 'The old way'),
      ]),
    );
    world.add('order', order());
    await world.calm();
    const next = workflow([
      trigger('order.placed'),
      handOut('s2', 'The new way'),
    ]);
    await world.items.change('workflow', id, {
      version: 2,
      versions: [...(versions as []), { ...next.versions[0], number: 2 }],
    });

    world.later(24);
    await runner.look();

    expect(runs()[0].status).toBe('done');
    expect(world.of('task')).toMatchObject([{ title: 'The old way' }]);
  });
});

describe('asking people', () => {
  it('goes on once everybody who has to said yes', async () => {
    const { world, runner, runs } = setUpRunner();
    world.add('workflow', chain());
    world.add('workflow', asksFirst());
    world.add('order', order());
    await world.calm();
    const [{ id }] = runs();
    expect(world.told.map(({ to }) => to)).toEqual(['noor', 'milo']);

    await expect(
      runner.answer(id, 'ada', { answer: 'approved' }),
    ).rejects.toThrow('You weren’t asked');
    await runner.answer(id, 'noor', { answer: 'approved' });
    expect(runs()[0].status).toBe('waiting');
    await expect(
      runner.answer(id, 'noor', { answer: 'approved' }),
    ).rejects.toThrow('You weren’t asked');
    await runner.answer(id, 'milo', { answer: 'approved' });

    expect(runs()[0].status).toBe('done');
    expect(world.of('task')).toHaveLength(1);
  });

  it('ends with one no', async () => {
    const { world, runner, runs } = setUpRunner();
    world.add('workflow', chain());
    world.add('workflow', asksFirst());
    world.add('order', order());
    await world.calm();

    await runner.answer(runs()[0].id, 'milo', {
      answer: 'declined',
      note: 'Too much',
    });

    expect(world.of('task')).toEqual([]);
    expect(runs()[0].steps.at(-1)).toMatchObject({ port: 'declined' });
    await expect(
      runner.answer(runs()[0].id, 'noor', { answer: 'approved' }),
    ).rejects.toThrow('any more');
  });

  it('never takes a missing chain for a yes', async () => {
    const { world, runs } = setUpRunner();
    world.add('workflow', { ...chain(), status: 'archived' });
    world.add('workflow', asksFirst());

    world.add('order', order());
    await world.calm();

    expect(runs()[0].steps.at(-1)).toMatchObject({ port: 'declined' });
    expect(world.of('task')).toEqual([]);
  });

  it('reminds people once when they are late', async () => {
    const { world, runner } = setUpRunner();
    world.add('workflow', chain());
    world.add('workflow', asksFirst());
    world.add('order', order());
    await world.calm();

    world.later(25);
    await runner.look();
    await runner.look();

    expect(world.told.map(({ message }) => message.tone)).toEqual([
      'neutral',
      'neutral',
      'warning',
      'warning',
    ]);
    expect(await runner.approvals.waitingFor('milo')).toHaveLength(1);
    expect(await runner.approvals.waitingFor('ada')).toEqual([]);
  });
});

function setUpRunner() {
  const world = new MadeUpWorld();
  world.people.set('noor', {
    id: 'noor',
    name: 'Noor',
    permissions: EVERYTHING,
  });
  const runner = new WorkflowRunner(world);
  world.hear = (change) => runner.hear(change);
  return {
    world,
    runner,
    runs: () => world.of('workflow-run') as unknown as readonly WorkflowRun[],
  };
}

const order = (more: object = {}) => ({
  number: 'A-1',
  status: 'placed',
  buyerId: 'ada',
  total: { amount: 640 },
  ...more,
});

function step(
  id: string,
  type: FlowStep['type'],
  uses?: string,
  settings: FlowStep['settings'] = {},
): FlowStep {
  return { id, type, uses, settings, x: 0, y: 0 };
}
const trigger = (topic: string) => step('s1', 'trigger', topic);
const handOut = (id: string, title = 'Look at {number}') =>
  step(id, 'action', 'task.start', {
    title,
    kind: 'other',
    priority: 'low',
    dueInDays: 1,
  });

/** Its steps one after the other, as long as `ports` doesn't say otherwise. */
function workflow(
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

const aboveFiveHundred = () =>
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

const asksFirst = () =>
  workflow(
    [
      trigger('order.placed'),
      step('s2', 'approval', undefined, { chainId: 'workflow-1' }),
      handOut('s3'),
    ],
    { s2: 'approved' },
  );

function chain() {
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
