import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { TaskDraft } from '@marketplace/entities/task/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoTaskSource } from './create-demo-task-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});
const draft: TaskDraft = {
  title: 'Sweep the pier',
  kind: 'other',
  priority: 'low',
  createdById: 'demo:3',
  aboutKind: 'store',
  aboutId: 'demo:1',
  steps: [{ text: 'Find a broom', done: false }],
  dueAt: '2026-03-12T12:00:00Z',
};

describe(createDemoTaskSource, () => {
  it.effect('is only done once every step is, and then says when', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id, steps } = yield* source.create(draft);

      expect(
        yield* Effect.flip(source.change(id, { status: 'done' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'There are steps left to do',
      });
      const done = yield* source.change(id, {
        status: 'done',
        steps: steps.map((step) => ({ ...step, done: true })),
      });

      expect(done.finishedAt).toBeDefined();
    }),
  );
});

function setup() {
  return createDemoTaskSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
