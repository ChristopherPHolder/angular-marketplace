import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { VenueDraft } from '@marketplace/entities/venue/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoVenueSource } from './create-demo-venue-source';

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
const draft: VenueDraft = {
  name: 'Ferry Shed',
  kind: 'theatre',
  city: 'Port Alder',
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Chairs',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [{ name: '1', seats: 8 }],
      },
    ],
    landmarks: [],
  },
  rooms: ['Shed'],
  access: [],
};

describe(createDemoVenueSource, () => {
  it.effect('stays closed while two rows have the same name', () =>
    Effect.gen(function* () {
      const source = setup();
      const [part] = draft.plan.parts;
      const { id } = yield* source.create({
        ...draft,
        plan: { ...draft.plan, parts: [part, part] },
      });

      expect(
        yield* Effect.flip(source.change(id, { status: 'open' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'Two places have the same name',
      });
    }),
  );
});

function setup() {
  return createDemoVenueSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
