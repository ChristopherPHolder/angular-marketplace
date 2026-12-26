import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { StoreDraft } from '@marketplace/entities/store/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoStoreSource } from './create-demo-store-source';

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
const draft: StoreDraft = {
  name: 'The pier',
  managerId: 'demo:3',
  street: '3 Ferry Quay',
  postalCode: '30150',
  city: 'Port Alder',
  country: 'ES',
  phone: '+00 555 0199',
  coordinates: { latitude: 47.2, longitude: 9.6 },
  timeZone: 'Europe/Vienna',
  hours: [],
  closures: [],
  services: [],
  area: 40,
};

describe(createDemoStoreSource, () => {
  it.effect('opens once it says when', () =>
    Effect.gen(function* () {
      yield* TestClock.setTime(Date.parse('2026-03-09T12:00:00Z'));
      const source = setup();
      const { id } = yield* source.create(draft);

      expect(
        yield* Effect.flip(source.change(id, { status: 'open' })),
      ).toMatchObject({
        _tag: 'Conflict',
      });
      const open = yield* source.change(id, {
        status: 'open',
        hours: [{ weekday: 1, opens: '09:00', closes: '18:00' }],
      });

      expect(open.openedAt).toBe('2026-03-09T12:00:00.000Z');
    }),
  );
});

function setup() {
  return createDemoStoreSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
