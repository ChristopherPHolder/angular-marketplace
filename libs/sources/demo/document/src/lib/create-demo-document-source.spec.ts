import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { DocumentDraft } from '@marketplace/entities/document/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoDocumentSource } from './create-demo-document-source';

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
const draft: DocumentDraft = {
  title: 'Rules of the pier',
  kind: 'policy',
  text: 'No running.',
  ownerId: 'demo:3',
  keepUntil: '2030-01-01T00:00:00Z',
};

describe(createDemoDocumentSource, () => {
  it.effect('keeps what has to be kept', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.create(draft);
      yield* source.change(id, { status: 'final' });
      yield* source.change(id, { status: 'archived' });

      expect(
        yield* Effect.flip(source.change(id, { status: 'deleted' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: 'This has to be kept for longer',
      });
    }),
  );
});

function setup() {
  return createDemoDocumentSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
