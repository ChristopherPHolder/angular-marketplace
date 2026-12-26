import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoWorkflowRunSource } from './create-demo-workflow-run-source';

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

describe(createDemoWorkflowRunSource, () => {
  it.effect('says in words what each step did', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ pageSize: 200 });

      const names = items.flatMap(({ steps }) => steps.map(({ name }) => name));
      expect(names.filter((name) => /^[a-z]/.test(name))).toEqual([]);
    }),
  );

  it.effect('tells the whole way of a run, one step after the other', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ pageSize: 200 });

      for (const { steps, status, values } of items) {
        expect(steps[0].type).toBe('trigger');
        const text = JSON.stringify(steps.map(({ input }) => input));
        expect(text, JSON.stringify(values)).not.toMatch(/\{\w+\}/);
        const last = steps[steps.length - 1];
        expect(
          ['running', 'waiting', 'failed'].includes(status)
            ? last.result
            : 'done',
        ).toBe(status === 'done' ? 'done' : status);
      }
      expect(new Set(items.map(({ status }) => status)).size).toBeGreaterThan(
        2,
      );
    }),
  );
});

function setup() {
  return createDemoWorkflowRunSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
