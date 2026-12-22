import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { MessageTemplateDraft } from '@marketplace/entities/message-template/model';
import { messageProblem } from '@marketplace/entities/message-template/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoMessageTemplateSource } from './create-demo-message-template-source';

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
const draft: MessageTemplateDraft = {
  name: 'The pier is closed',
  purpose: 'news',
  channel: 'email',
  topic: 'pier.closed',
  subject: 'Not today',
  blocks: [{ id: 'b1', kind: 'heading', title: 'Too windy', level: 2 }],
  look: {
    width: 600,
    background: '#eeeeee',
    paper: '#ffffff',
    accent: '#1f4e5f',
    rounded: false,
  },
  senderName: 'Harbour',
  language: 'en',
  ownerId: 'demo:3',
};

describe(createDemoMessageTemplateSource, () => {
  it('has messages from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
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
      sent: 0,
      opened: 0,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoMessageTemplateSource(harbour, connection);
    const elsewhere = createDemoMessageTemplateSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'The pier is closed again' });

    expect(await here.find([id])).toMatchObject([
      { name: 'The pier is closed again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paused' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(messageProblem).filter(Boolean)).toEqual([]);
  });
});

function setup() {
  return createDemoMessageTemplateSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
