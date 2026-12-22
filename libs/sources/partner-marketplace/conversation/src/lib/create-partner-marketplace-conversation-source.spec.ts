import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceConversationSource } from './create-partner-marketplace-conversation-source';
import { fromConversation, toConversation } from './to-conversation';

const theirs = {
  id: '7',
  status: 'closed',
  subject: 'Is it still available?',
  buyerRef: 'demo:7',
  buyerName: 'A name',
  ownerRef: 'demo:7',
  ownerName: 'A name',
  adId: '7',
  adHeadline: 'A name',
  chatType: 'support',
  lines: [
    {
      id: '1',
      fromRef: 'demo:7',
      fromName: 'A name',
      body: 'Hello! Is it still available?',
      at: 1773014400000,
    },
  ],
  unreadCount: 1,
  lastLineAt: 1773014400000,
} as const;
const ours = {
  id: 'partner-marketplace:7',
  status: 'archived',
  subject: 'Is it still available?',
  startedById: 'demo:7',
  startedByName: 'A name',
  withId: 'demo:7',
  withName: 'A name',
  listingId: 'partner-marketplace:7',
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
      status: 'closed',
      subject: 'Is it still available?',
      buyerRef: 'demo:7',
      ownerRef: 'demo:7',
      adId: '7',
      chatType: 'support',
      lines: [
        {
          id: '1',
          fromRef: 'demo:7',
          fromName: 'A name',
          body: 'Hello! Is it still available?',
          at: 1773014400000,
        },
      ],
    });
  });
});

describe(createPartnerMarketplaceConversationSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('partner-marketplace:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'partner-marketplace:nothing',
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
      listingId: 'partner-marketplace:7',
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

    expect(made.id).toMatch(/^partner-marketplace:/);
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
      listingId: 'partner-marketplace:7',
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
      listingId: 'partner-marketplace:7',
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
    await expect(source.remove('partner-marketplace:1')).rejects.toMatchObject({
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
  return createPartnerMarketplaceConversationSource(
    harbour,
    createPartnerMarketplaceConnection({ now }),
  );
}
