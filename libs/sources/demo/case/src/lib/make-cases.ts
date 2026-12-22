import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Case } from '@marketplace/entities/case/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CaseRecord = Omit<
  Case,
  'openedByName' | 'assigneeName' | 'conversationName'
>;

const ASKED = [
  ['I can’t sign in', 'I tried it twice and get the same message.', 'account'],
  [
    'Where is my refund?',
    'It was announced last week, but nothing arrived.',
    'payment',
  ],
  [
    'How do I change my address?',
    'I moved, and the next parcel should go to the new place.',
    'account',
  ],
  ['My order is stuck', 'It says "being prepared" since Monday.', 'order'],
  [
    'My listing isn’t shown',
    'I published it yesterday and can’t find it.',
    'listing',
  ],
  [
    'Can I get an invoice for a company?',
    'The name on it has to be a different one.',
    'other',
  ],
] as const;

/** Cases on the first day, the same ones every time the server starts. */
export function makeCases(
  demo: DemoMarket,
  chance: Chance,
): readonly CaseRecord[] {
  return count(80, (number) => {
    const [subject, text, topic] = ASKED[number % ASKED.length];
    const status = chance.weighted({
      new: 3,
      open: 4,
      waiting: 3,
      solved: 4,
      closed: 3,
    });
    const isDone = status === 'solved' || status === 'closed';
    const opened = isDone ? chance.between(5, 90) : chance.mostlyLow(0.1, 5);
    return {
      id: `demo:${number}`,
      status,
      number: `C-${500 + number}`,
      subject,
      text,
      topic,
      priority: chance.weighted({ normal: 6, low: 2, urgent: 1 }),
      openedById: demo.world.somebody(chance).id,
      assigneeId:
        status === 'new'
          ? undefined
          : chance.pick(['demo:3', 'demo:27', 'demo:54']),
      conversationId: chance.happens(0.5) ? `demo:${number}` : undefined,
      satisfaction:
        isDone && chance.happens(0.6) ? chance.between(2, 5) : undefined,
      openedAt: demo.at(-opened),
      updatedAt: demo.at(-opened * chance.next()),
      answerBy: isDone ? undefined : demo.at(2 - opened),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
