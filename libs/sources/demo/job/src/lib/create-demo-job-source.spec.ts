import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { JobDraft } from '@marketplace/entities/job/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoJobSource } from './create-demo-job-source';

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
const draft: JobDraft = {
  title: 'Keeper of the pier',
  team: 'stores',
  kind: 'part-time',
  workplace: 'on-site',
  level: 'starting',
  city: 'Port Alder',
  country: 'ES',
  summary: 'You keep it standing.',
  about: 'It is old.',
  tasks: ['Look for loose boards'],
  skills: ['You can swim'],
  offers: ['A coat'],
  payFrom: { amount: 2000, currency: 'EUR' },
  payTo: { amount: 2400, currency: 'EUR' },
  hours: 20,
  questions: [],
  managerId: 'demo:3',
  places: 1,
};

describe(createDemoJobSource, () => {
  it.effect('says since when people can apply', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id, publishedAt } = yield* source.create(draft);

      const open = yield* source.change(id, { status: 'open' });

      expect(publishedAt).toBeUndefined();
      expect(open.publishedAt).toBeDefined();
    }),
  );

  it.effect('is never open without saying what it pays', () =>
    Effect.gen(function* () {
      const source = setup();
      const nothing = { amount: 0, currency: 'EUR' };
      const { id } = yield* source.create({
        ...draft,
        payFrom: nothing,
        payTo: nothing,
      });

      expect(
        yield* Effect.flip(source.change(id, { status: 'open' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'Say what it pays before you publish it',
      });
    }),
  );
});

function setup() {
  return createDemoJobSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
