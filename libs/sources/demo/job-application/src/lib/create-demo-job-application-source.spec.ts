import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { JobApplicationDraft } from '@marketplace/entities/job-application/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoJobApplicationSource } from './create-demo-job-application-source';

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
const draft: JobApplicationDraft = {
  jobId: 'demo:1',
  name: 'Juno Hale',
  email: 'juno@mail.invalid',
  answers: [],
  source: 'site',
  mayKeep: false,
};

describe(createDemoJobApplicationSource, () => {
  it.effect('keeps nothing for longer than people agreed to', () =>
    Effect.gen(function* () {
      const source = setup();

      const { appliedAt, deleteAt } = yield* source.create(draft);
      const longer = yield* source.create({ ...draft, mayKeep: true });

      expect(daysBetween(appliedAt, deleteAt)).toBe(180);
      expect(daysBetween(longer.appliedAt, longer.deleteAt)).toBe(730);
    }),
  );

  it.effect('turns nobody away without a word', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.create(draft);

      expect(
        yield* Effect.flip(source.change(id, { status: 'rejected' })),
      ).toMatchObject({ _tag: 'Conflict' });
      expect(
        yield* source.change(id, {
          status: 'rejected',
          reason: 'Too far away',
        }),
      ).toMatchObject({ status: 'rejected' });
    }),
  );

  const daysBetween = (from: string, to: string) =>
    (Date.parse(to) - Date.parse(from)) / 86_400_000;
});

function setup() {
  return createDemoJobApplicationSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
