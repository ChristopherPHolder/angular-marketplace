import { readMessageTemplate } from './read-message-template';
import {
  messageTemplateWords,
  selectMessageTemplates,
} from './select-message-templates';
import type { MessageTemplate } from './message-template';

const messageTemplate: MessageTemplate = {
  id: 'demo:1',
  status: 'draft',
  name: 'Order received',
  purpose: 'order',
  channel: 'email',
  topic: 'order.paid',
  subject: 'Thank you, {firstName}',
  blocks: [
    { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
    {
      id: 'b2',
      kind: 'notice',
      tone: 'info',
      title: '',
      text: 'Take your time.',
    },
  ],
  look: {
    width: 480,
    background: '#f3f1ec',
    paper: '#ffffff',
    accent: '#1f4e5f',
    rounded: false,
  },
  senderName: 'Harbour',
  language: 'en',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  sent: 0,
  opened: 20,
  clicked: 1,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readMessageTemplate, () => {
  it('reads what we send, and nothing else', () => {
    expect(readMessageTemplate({ ...messageTemplate, surprise: true })).toEqual(
      messageTemplate,
    );
  });

  it('refuses it without name', () => {
    expect(
      readMessageTemplate({ ...messageTemplate, name: undefined }),
    ).toBeUndefined();
    expect(
      readMessageTemplate({ ...messageTemplate, status: 'made-up' }),
    ).toBeUndefined();
    expect(readMessageTemplate('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readMessageTemplate({ ...messageTemplate, preview: Symbol() }),
    ).toEqual(messageTemplate);
  });
});

describe(selectMessageTemplates, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...messageTemplate,
      id: `demo:${id}`,
    }));
    const all = [messageTemplate, ...others];

    expect(messageTemplateWords(messageTemplate)).toContain('Order received');
    expect(
      selectMessageTemplates(all, { text: 'order', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectMessageTemplates(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectMessageTemplates(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });
});
