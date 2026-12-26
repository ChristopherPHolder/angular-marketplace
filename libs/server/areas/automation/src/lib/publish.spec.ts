import { Effect } from 'effect';
import { it } from '@effect/vitest';
import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { KeptWorkflow } from './automation-items';
import { makeMadeUpWorld, refusalOf } from './made-up-world';
import { publishWorkflow } from './publish';

const noor = {
  id: 'noor',
  name: 'Noor',
  permissions: ['automation.approvals.manage'],
};

describe(publishWorkflow, () => {
  it.effect('counts versions and keeps the ones before', () =>
    Effect.gen(function* () {
      const { world, workflow } = yield* createWorkflow();

      const first = yield* publishWorkflow(
        world,
        workflow,
        noor,
        'The first one',
      );
      const second = yield* publishWorkflow(world, first, noor, 'Again');

      expect(second).toMatchObject({
        version: 2,
        trigger: 'order.placed',
        versions: [
          { number: 1, note: 'The first one', publishedById: 'noor' },
          { number: 2, note: 'Again', publishedAt: '2026-03-09T12:00:00.000Z' },
        ],
      });
    }),
  );

  it.effect('refuses what isn’t finished, whatever the browser said', () =>
    Effect.gen(function* () {
      const { world, workflow } = yield* createWorkflow({ title: '' });

      expect(
        yield* refusalOf(publishWorkflow(world, workflow, noor, '')),
      ).toContain('Correct what is missing first');
      expect(world.of('workflow')[0]['version']).toBe(0);
    }),
  );

  it.effect('lets nobody publish what they may not do themselves', () =>
    Effect.gen(function* () {
      const { world, workflow } = yield* createWorkflow();

      expect(
        yield* refusalOf(
          publishWorkflow(world, workflow, { ...noor, permissions: [] }, ''),
        ),
      ).toContain('It does something you may not do yourself');
    }),
  );

  it.effect('refuses a chain that asks nobody', () =>
    Effect.gen(function* () {
      const { world, workflow } = yield* createWorkflow();
      const chain = { ...workflow, kind: 'approval' as const, definition: {} };

      expect(
        yield* refusalOf(publishWorkflow(world, chain, noor, '')),
      ).toContain('Correct what is missing first');
    }),
  );
});

const createWorkflow = Effect.fnUntraced(function* (settings: object = {}) {
  const world = yield* makeMadeUpWorld;
  const step = (id: string, more: Partial<FlowStep>) => ({
    id,
    type: 'action',
    settings: {},
    x: 0,
    y: 0,
    ...more,
  });
  const definition = {
    steps: [
      step('s1', { type: 'trigger', uses: 'order.placed' }),
      step('s2', {
        uses: 'task.start',
        settings: {
          title: 'Look',
          kind: 'other',
          priority: 'low',
          dueInDays: 1,
          ...settings,
        },
      }),
    ],
    links: [{ from: 's1', port: 'next', to: 's2' }],
  };
  const workflow = (yield* world.add('workflow', {
    kind: 'flow',
    status: 'draft',
    version: 0,
    versions: [],
    definition,
  })) as KeptWorkflow;
  return { world, workflow };
});
