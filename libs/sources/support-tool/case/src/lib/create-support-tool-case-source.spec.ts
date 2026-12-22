import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createSupportToolConnection } from '@marketplace/sources/support-tool/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createSupportToolCaseSource } from './create-support-tool-case-source';
import { fromCase, toCase } from './to-case';

const theirs = {
  id: '7',
  status: 'open',
  display_id: 'C-501',
  subject: 'I can’t sign in',
  description: 'I tried it twice and get the same message.',
  category: 'order',
  priority: 'medium',
  requester_ref: 'demo:7',
  requester_name: 'A name',
  agent_ref: 'demo:7',
  agent_name: 'A name',
  thread_id: '7',
  thread_subject: 'A name',
  csat: 4,
  created_at: '2026-03-09T00:00:00.000Z',
  updated_at: '2026-03-09T00:00:00.000Z',
  due_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'support-tool:7',
  status: 'open',
  number: 'C-501',
  subject: 'I can’t sign in',
  text: 'I tried it twice and get the same message.',
  topic: 'order',
  priority: 'normal',
  openedById: 'demo:7',
  openedByName: 'A name',
  assigneeId: 'demo:7',
  assigneeName: 'A name',
  conversationId: 'support-tool:7',
  conversationName: 'A name',
  satisfaction: 4,
  openedAt: '2026-03-09T00:00:00.000Z',
  updatedAt: '2026-03-09T00:00:00.000Z',
  answerBy: '2026-03-09T00:00:00.000Z',
} as const;

describe(toCase, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toCase(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toCase({ ...theirs, status: 'brand-new' }).status).toBe('new');
  });
});

describe(fromCase, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromCase(ours)).toEqual({
      status: 'open',
      subject: 'I can’t sign in',
      description: 'I tried it twice and get the same message.',
      category: 'order',
      priority: 'medium',
      requester_ref: 'demo:7',
      agent_ref: 'demo:7',
      thread_id: '7',
      csat: 4,
      due_at: '2026-03-09T00:00:00.000Z',
    });
  });
});

describe(createSupportToolCaseSource, () => {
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
      status: 'open',
      subject: 'I can’t sign in',
      text: 'I tried it twice and get the same message.',
      topic: 'order',
      priority: 'normal',
      openedById: 'demo:7',
      assigneeId: 'demo:7',
      conversationId: 'support-tool:7',
      satisfaction: 4,
      answerBy: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^support-tool:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { openedAt } = await source.create({
      status: 'open',
      subject: 'I can’t sign in',
      text: 'I tried it twice and get the same message.',
      topic: 'order',
      priority: 'normal',
      openedById: 'demo:7',
      assigneeId: 'demo:7',
      conversationId: 'support-tool:7',
      satisfaction: 4,
      answerBy: '2026-03-09T00:00:00.000Z',
    });

    expect(openedAt).toBe('2026-03-12T12:00:00.000Z');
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
      status: 'open',
      subject: 'I can’t sign in',
      text: 'I tried it twice and get the same message.',
      topic: 'order',
      priority: 'normal',
      openedById: 'demo:7',
      assigneeId: 'demo:7',
      conversationId: 'support-tool:7',
      satisfaction: 4,
      answerBy: '2026-03-09T00:00:00.000Z',
    });

    await expect(source.change(id, { status: 'new' })).rejects.toMatchObject({
      status: 409,
    });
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
  return createSupportToolCaseSource(
    harbour,
    createSupportToolConnection({ now }),
  );
}
