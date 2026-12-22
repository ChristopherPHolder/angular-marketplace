import type { MessageTemplate } from './message-template';
import {
  canMessageTemplateBecome,
  fillInMessage,
  isMessageTemplateOpen,
  messageProblem,
  nextMessageTemplateStatuses,
  placeholdersIn,
} from './message-template-rules';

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
const create = (changes: Partial<MessageTemplate> = {}): MessageTemplate => ({
  ...messageTemplate,
  ...changes,
});

describe('the rules of a message', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextMessageTemplateStatuses(one)).toEqual([
      'review',
      'active',
      'archived',
    ]);
    expect(canMessageTemplateBecome(one, 'review')).toBe(true);
    expect(canMessageTemplateBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isMessageTemplateOpen(create({ status: 'draft' }))).toBe(true);
    expect(isMessageTemplateOpen(create({ status: 'active' }))).toBe(false);
  });

  it('finds the words to fill in, also in links', () => {
    const button = {
      id: 'b1',
      kind: 'button' as const,
      label: 'To {orderNumber}',
      link: '/orders/{orderId}',
    };
    const message = create({
      subject: 'Hi {firstName}',
      preview: '{firstName}?',
      blocks: [button],
    });

    expect(placeholdersIn(message)).toEqual([
      'firstName',
      'orderNumber',
      'orderId',
    ]);
  });

  it('keeps what nobody knows', () => {
    expect(
      fillInMessage('Hi {firstName}, {amount}', { firstName: 'Ada' }),
    ).toBe('Hi Ada, {amount}');
  });

  it('is only sent when it says something', () => {
    expect(messageProblem(create({ status: 'active', blocks: [] }))).toBe(
      'There is nothing in it yet',
    );
    expect(
      messageProblem(
        create({ status: 'active', channel: 'email', subject: '' }),
      ),
    ).toBe('It needs a subject');
    expect(
      messageProblem(create({ status: 'draft', blocks: [] })),
    ).toBeUndefined();
  });
});
