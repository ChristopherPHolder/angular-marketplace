import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createSupportToolConnection } from '@marketplace/sources/support-tool/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createSupportToolConversationSource } from './create-support-tool-conversation-source';
import { fromConversation, toConversation } from './to-conversation';

const theirs = {
  id: '7',
  status: 'archived',
  subject: 'Is it still available?',
  requester_ref: 'demo:7',
  requester_name: 'A name',
  agent_ref: 'demo:7',
  agent_name: 'A name',
  product_ref: 'demo:7',
  product_name: 'A name',
  channel: 'help_center',
  entries: [
    {
      id: '1',
      author_ref: 'demo:7',
      author_name: 'A name',
      body: 'Hello! Is it still available?',
      created_at: '2026-03-09T00:00:00.000Z',
    },
  ],
  unread_count: 1,
  last_reply_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'support-tool:7',
  status: 'archived',
  subject: 'Is it still available?',
  startedById: 'demo:7',
  startedByName: 'A name',
  withId: 'demo:7',
  withName: 'A name',
  listingId: 'demo:7',
  listingName: 'A name',
  kind: 'support',
  messages: [
    {
      id: '1',
      authorId: 'demo:7',
      authorName: 'A name',
      text: 'Hello! Is it still available?',
      sentAt: '2026-03-09T00:00:00.000Z',
    },
  ],
  unread: 1,
  lastMessageAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toConversation, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toConversation(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toConversation({ ...theirs, status: 'brand-new' }).status).toBe(
      'open',
    );
  });
});

describe(fromConversation, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromConversation(ours)).toEqual({
      status: 'archived',
      subject: 'Is it still available?',
      requester_ref: 'demo:7',
      agent_ref: 'demo:7',
      product_ref: 'demo:7',
      channel: 'help_center',
      entries: [
        {
          id: '1',
          author_ref: 'demo:7',
          author_name: 'A name',
          body: 'Hello! Is it still available?',
          created_at: '2026-03-09T00:00:00.000Z',
        },
      ],
    });
  });
});

describe(createSupportToolConversationSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('support-tool:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'support-tool:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'archived',
      subject: 'Is it still available?',
      startedById: 'demo:7',
      withId: 'demo:7',
      listingId: 'demo:7',
      kind: 'support',
      messages: [
        {
          id: '1',
          authorId: 'demo:7',
          authorName: 'A name',
          text: 'Hello! Is it still available?',
          sentAt: '2026-03-09T00:00:00.000Z',
        },
      ],
    });

    expect(made.id).toMatch(/^support-tool:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { lastMessageAt } = await source.create({
      status: 'archived',
      subject: 'Is it still available?',
      startedById: 'demo:7',
      withId: 'demo:7',
      listingId: 'demo:7',
      kind: 'support',
      messages: [
        {
          id: '1',
          authorId: 'demo:7',
          authorName: 'A name',
          text: 'Hello! Is it still available?',
          sentAt: '2026-03-09T00:00:00.000Z',
        },
      ],
    });

    expect(lastMessageAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { subject: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, subject: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'archived',
      subject: 'Is it still available?',
      startedById: 'demo:7',
      withId: 'demo:7',
      listingId: 'demo:7',
      kind: 'support',
      messages: [
        {
          id: '1',
          authorId: 'demo:7',
          authorName: 'A name',
          text: 'Hello! Is it still available?',
          sentAt: '2026-03-09T00:00:00.000Z',
        },
      ],
    });

    await expect(
      source.change(id, { status: 'blocked' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('support-tool:1')).rejects.toMatchObject({
      status: 405,
    });
  });
});

function setup(now = fixedClock().now) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createSupportToolConversationSource(
    harbour,
    createSupportToolConnection({ now }),
  );
}
