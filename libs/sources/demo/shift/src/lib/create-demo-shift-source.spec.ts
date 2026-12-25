import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { shiftProblem } from '@marketplace/entities/shift/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoShiftSource } from './create-demo-shift-source';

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

describe(createDemoShiftSource, () => {
  it.effect('has a plan that works', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ pageSize: 200 });

      expect(
        items.map((shift) => shiftProblem(shift, items)).filter(Boolean),
      ).toEqual([]);
    }),
  );
});

function setup() {
  return createDemoShiftSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
