import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ConversationDraft } from '@marketplace/entities/conversation/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoConversationSource } from './create-demo-conversation-source';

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
const draft: ConversationDraft = {
  subject: 'About the boat',
  startedById: 'demo:1',
  withId: 'demo:2',
  kind: 'private',
  messages: [
    {
      id: '1',
      authorId: 'demo:1',
      authorName: '',
      text: 'Does it float?',
      sentAt: '2026-03-09T11:00:00Z',
    },
  ],
};

describe(createDemoConversationSource, () => {
  it('has conversations from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.startedByName,
      item.withName,
      item.listingName,
    ]);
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
      status: 'open',
      startedByName: 'Ada Field',
      withName: 'Milo Brandt',
      lastMessageAt: '2026-03-09T11:00:00Z',
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoConversationSource(harbour, connection);
    const elsewhere = createDemoConversationSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { subject: 'About the boat again' });

    expect(await here.find([id])).toMatchObject([
      { subject: 'About the boat again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });
});

function setup() {
  return createDemoConversationSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
