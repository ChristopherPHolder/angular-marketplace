import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { SourceUnavailable } from '@marketplace/server/http';
import { memoryStorage } from '@marketplace/toolkit/storage';
import {
  aboveFiveHundred,
  asksFirst,
  chain,
  handOut,
  order,
  step,
  trigger,
  workflow,
} from './made-up-workflows';
import { makeMadeUpWorld, refusalOf } from './made-up-world';
import { MOST_IN_A_ROW } from './walk-workflow';
import { makeWorkflowRunner } from './workflow-runner';

const EVERYTHING = [
  'automation.approvals.manage',
  'operations.order-admin.manage',
  'operations.support-desk.manage',
  'studio.broadcasts.manage',
  'automation.workflows.manage',
];

describe(makeWorkflowRunner, () => {
  it.effect('goes the way the order says, and remembers each step', () =>
    Effect.gen(function* () {
      const { world, runs } = yield* setUpRunner;
      yield* world.add('workflow', aboveFiveHundred());

      yield* world.add('order', order({ total: { amount: 640 } }));
      yield* world.calm;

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
    }),
  );

  it.effect('does nothing for an order below the limit', () =>
    Effect.gen(function* () {
      const { world, runs } = yield* setUpRunner;
      yield* world.add('workflow', aboveFiveHundred());

      yield* world.add('order', order({ total: { amount: 40 } }));
      yield* world.calm;

      expect(runs()).toMatchObject([{ status: 'done' }]);
      expect(world.of('task')).toEqual([]);
    }),
  );

  it.effect(
    'may only do what whoever looks after it may do, at that moment',
    () =>
      Effect.gen(function* () {
        const { world, runs } = yield* setUpRunner;
        yield* world.add('workflow', aboveFiveHundred());
        world.people.set('noor', { id: 'noor', name: 'Noor', permissions: [] });

        yield* world.add('order', order());
        yield* world.calm;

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
      }),
  );

  it.effect(
    'tries again when something doesn’t answer, and hides what it said',
    () =>
      Effect.gen(function* () {
        const { world, runs } = yield* setUpRunner;
        yield* world.add('workflow', aboveFiveHundred());
        let calls = 0;
        world.before = (kind) => {
          return kind === 'task' && ++calls < 6
            ? new SourceUnavailable({ message: '10.0.0.4 refused' })
            : Effect.void;
        };

        yield* world.add('order', order());
        yield* world.calm;

        expect(calls).toBe(3);
        expect(runs()[0]).toMatchObject({
          status: 'failed',
          problem: 'The other side didn’t answer',
        });
        expect(JSON.stringify(runs())).not.toContain('10.0.0.4');
      }),
  );

  it.effect('goes on where it failed when somebody tries again', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      yield* world.add('workflow', aboveFiveHundred());
      world.before = (kind) =>
        kind === 'task' ? Effect.die(new Error('Nobody there')) : Effect.void;
      yield* world.add('order', order());
      yield* world.calm;
      world.before = () => Effect.void;

      yield* runner.retry(runs()[0].id);

      expect(runs()[0].status).toBe('done');
      expect(runs()[0].steps.map(({ stepId }) => stepId)).toEqual([
        's1',
        's2',
        's3',
      ]);
      expect(world.of('task')).toHaveLength(1);
      expect(yield* refusalOf(runner.retry(runs()[0].id))).toContain(
        'Only what failed',
      );
    }),
  );

  it.effect(
    'stops when it runs too often within an hour, and says so once',
    () =>
      Effect.gen(function* () {
        const { world, runs } = yield* setUpRunner;
        yield* world.add('workflow', {
          ...aboveFiveHundred(),
          limitPerHour: 2,
        });

        for (let count = 0; count < 5; count++)
          yield* world.add('order', order());
        yield* world.calm;

        expect(runs().map(({ status }) => status)).toEqual([
          'done',
          'done',
          'stopped',
        ]);
        expect(world.told).toHaveLength(1);
        yield* TestClock.adjust('2 hours');
        yield* world.add('order', order());
        yield* world.calm;
        expect(runs()).toHaveLength(4);
      }),
  );

  it.effect('doesn’t go round in circles when workflows start each other', () =>
    Effect.gen(function* () {
      const { world, runs } = yield* setUpRunner;
      // It opens a case for a case, which no editor would let through.
      yield* world.add(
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

      yield* world.add('case', { subject: 'Help', openedById: 'ada' });
      yield* world.calm;

      expect(runs()).toHaveLength(MOST_IN_A_ROW + 1);
      expect(runs().at(-1)).toMatchObject({
        status: 'stopped',
        problem: 'Workflows started each other too often',
      });
    }),
  );

  it.effect('waits, and goes on when it is time', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      yield* world.add(
        'workflow',
        workflow([
          trigger('order.placed'),
          step('s2', 'wait', undefined, { amount: 2, unit: 'days' }),
          handOut('s3'),
        ]),
      );
      yield* world.add('order', order());
      yield* world.calm;

      yield* TestClock.adjust('47 hours');
      yield* runner.look();
      expect(runs()[0]).toMatchObject({
        status: 'waiting',
        resumeAt: '2026-03-11T12:00:00.000Z',
      });
      yield* TestClock.adjust('1 hour');
      yield* runner.look();

      expect(runs()[0].status).toBe('done');
      expect(world.of('task')).toHaveLength(1);
    }),
  );

  it.effect(
    'goes on at once when what it waits for happens to the same order',
    () =>
      Effect.gen(function* () {
        const { world, runs } = yield* setUpRunner;
        yield* world.add(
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
        yield* world.add('order', order());
        yield* world.add('order', order());
        yield* world.calm;

        yield* world.items.change('order', 'order-2', { status: 'shipped' });
        yield* world.calm;

        expect(runs().map(({ status }) => status)).toEqual(['waiting', 'done']);
      }),
  );

  it.effect('starts by the clock, once', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      yield* world.add(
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

      yield* TestClock.adjust('19 hours');
      yield* runner.look();
      expect(runs()).toHaveLength(0);
      yield* TestClock.adjust('1 hour');
      yield* runner.look();
      yield* runner.look();

      expect(runs()).toMatchObject([{ status: 'done', startedBy: 'schedule' }]);
    }),
  );

  it.effect('keeps to what was published when a run began', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      const { id, versions } = yield* world.add(
        'workflow',
        workflow([
          trigger('order.placed'),
          step('s2', 'wait', undefined, { amount: 1, unit: 'days' }),
          handOut('s3', 'The old way'),
        ]),
      );
      yield* world.add('order', order());
      yield* world.calm;
      const next = workflow([
        trigger('order.placed'),
        handOut('s2', 'The new way'),
      ]);
      yield* world.items.change('workflow', id, {
        version: 2,
        versions: [...(versions as []), { ...next.versions[0], number: 2 }],
      });

      yield* TestClock.adjust('24 hours');
      yield* runner.look();

      expect(runs()[0].status).toBe('done');
      expect(world.of('task')).toMatchObject([{ title: 'The old way' }]);
    }),
  );
});

describe('asking people', () => {
  it.effect('goes on once everybody who has to said yes', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      yield* world.add('workflow', chain());
      yield* world.add('workflow', asksFirst());
      yield* world.add('order', order());
      yield* world.calm;
      const [{ id }] = runs();
      expect(world.told.map(({ to }) => to)).toEqual(['noor', 'milo']);

      expect(
        yield* refusalOf(runner.answer(id, 'ada', { answer: 'approved' })),
      ).toContain('You weren’t asked');
      yield* runner.answer(id, 'noor', { answer: 'approved' });
      expect(runs()[0].status).toBe('waiting');
      expect(
        yield* refusalOf(runner.answer(id, 'noor', { answer: 'approved' })),
      ).toContain('You weren’t asked');
      yield* runner.answer(id, 'milo', { answer: 'approved' });

      expect(runs()[0].status).toBe('done');
      expect(world.of('task')).toHaveLength(1);
    }),
  );

  it.effect('ends with one no', () =>
    Effect.gen(function* () {
      const { world, runner, runs } = yield* setUpRunner;
      yield* world.add('workflow', chain());
      yield* world.add('workflow', asksFirst());
      yield* world.add('order', order());
      yield* world.calm;

      yield* runner.answer(runs()[0].id, 'milo', {
        answer: 'declined',
        note: 'Too much',
      });

      expect(world.of('task')).toEqual([]);
      expect(runs()[0].steps.at(-1)).toMatchObject({ port: 'declined' });
      expect(
        yield* refusalOf(
          runner.answer(runs()[0].id, 'noor', { answer: 'approved' }),
        ),
      ).toContain('any more');
    }),
  );

  it.effect('never takes a missing chain for a yes', () =>
    Effect.gen(function* () {
      const { world, runs } = yield* setUpRunner;
      yield* world.add('workflow', { ...chain(), status: 'archived' });
      yield* world.add('workflow', asksFirst());

      yield* world.add('order', order());
      yield* world.calm;

      expect(runs()[0].steps.at(-1)).toMatchObject({ port: 'declined' });
      expect(world.of('task')).toEqual([]);
    }),
  );

  it.effect('reminds people once when they are late', () =>
    Effect.gen(function* () {
      const { world, runner } = yield* setUpRunner;
      yield* world.add('workflow', chain());
      yield* world.add('workflow', asksFirst());
      yield* world.add('order', order());
      yield* world.calm;

      yield* TestClock.adjust('25 hours');
      yield* runner.look();
      yield* runner.look();

      expect(world.told.map(({ message }) => message.tone)).toEqual([
        'neutral',
        'neutral',
        'warning',
        'warning',
      ]);
      expect(yield* runner.approvals.waitingFor('milo')).toHaveLength(1);
      expect(yield* runner.approvals.waitingFor('ada')).toEqual([]);
    }),
  );
});

const setUpRunner = Effect.gen(function* () {
  const world = yield* makeMadeUpWorld;
  world.people.set('noor', {
    id: 'noor',
    name: 'Noor',
    permissions: EVERYTHING,
  });
  const runner = yield* makeWorkflowRunner(
    world,
    memoryStorage().records('starts'),
  );
  world.hear = runner.hear;
  return {
    world,
    runner,
    runs: () =>
      world.of('workflow-run') as readonly unknown[] as readonly WorkflowRun[],
  };
});
