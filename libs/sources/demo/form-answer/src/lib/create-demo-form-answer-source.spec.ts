import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoFormAnswerSource } from './create-demo-form-answer-source';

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

describe(createDemoFormAnswerSource, () => {
  it.effect('has as many answers as each form says', () =>
    Effect.gen(function* () {
      const connection = createDemoConnection({ firstDay: fixedClock().now() });
      const { items } = yield* createDemoFormAnswerSource(
        harbour,
        connection,
      ).list({ pageSize: 200 });

      const first = items.filter(({ formId }) => formId === 'demo:2');
      expect(first).toHaveLength(64);
      expect(
        first.every(({ values }) => typeof values['recommend'] === 'number'),
      ).toBe(true);
    }),
  );
});
