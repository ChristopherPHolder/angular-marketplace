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
  it('has documents from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.ownerName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'draft',
      ownerName: 'Noor Vale',
      version: 1,
      confirmedByIds: [],
      visibility: 'certain',
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoDocumentSource(harbour, connection);
    const elsewhere = createDemoDocumentSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { title: 'Rules of the pier again' });

    expect(await here.find([id])).toMatchObject([
      { title: 'Rules of the pier again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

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
