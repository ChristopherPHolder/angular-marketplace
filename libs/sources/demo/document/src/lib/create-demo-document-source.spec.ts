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
  it('keeps what has to be kept', async () => {
    const source = setup();
    const { id } = await source.create(draft);
    await source.change(id, { status: 'final' });
    await source.change(id, { status: 'archived' });

    await expect(
      source.change(id, { status: 'deleted' }),
    ).rejects.toMatchObject({
      status: 409,
      message: 'This has to be kept for longer',
    });
  });
});

function setup() {
  return createDemoDocumentSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
