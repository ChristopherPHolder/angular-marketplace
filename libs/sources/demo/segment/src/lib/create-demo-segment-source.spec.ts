import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { SegmentDraft } from '@marketplace/entities/segment/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoSegmentSource } from './create-demo-segment-source';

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
const draft: SegmentDraft = {
  name: 'Friends of the harbour',
  match: 'all',
  conditions: [{ fact: 'orders', compare: 'at-least', value: '1' }],
  ownerId: 'demo:3',
};

describe(createDemoSegmentSource, () => {
  it.effect('counts who belongs to it', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id, size } = yield* source.create(draft);

      expect(size).toBeGreaterThan(0);
      expect(yield* source.change(id, { conditions: [] })).toMatchObject({
        size: 0,
      });
      expect(
        yield* Effect.flip(source.change(id, { status: 'active' })),
      ).toMatchObject({ _tag: 'Conflict' });
    }),
  );

  it.effect('has somebody in every one that is in use', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ filters: { status: 'active' } });

      expect(items.filter(({ size }) => !size).map(({ name }) => name)).toEqual(
        [],
      );
    }),
  );
});

function setup() {
  return createDemoSegmentSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
