import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  MADE_UP_MESSAGES,
  messageAbout,
} from '@marketplace/sources/made-up/world';
import type { MessageTemplate } from '@marketplace/entities/message-template/model';

/** Without what is worked out each time: names that follow from the rest. */
export type MessageTemplateRecord = Omit<MessageTemplate, 'ownerName'>;

/** Messages on the first day, the same ones every time the server starts. */
export function makeMessageTemplates(
  demo: DemoStart,
  chance: Chance,
): readonly MessageTemplateRecord[] {
  const { language } = demo.world;
  const { name } = demo.configuration;
  return count(MADE_UP_MESSAGES, (number) => {
    const message = messageAbout(language, number - 1);
    const status =
      number <= 3
        ? 'active'
        : chance.weighted({ active: 7, draft: 2, review: 1, paused: 1 });
    const isSent = status === 'active' || status === 'paused';
    const isUsual =
      message.purpose === 'order' || message.purpose === 'account';
    return {
      ...message,
      id: `demo:${number}`,
      status,
      language,
      look: {
        width: 600,
        background: '#f3f2ee',
        paper: '#ffffff',
        accent: '#1f4e5f',
        rounded: true,
      },
      senderName: name,
      replyTo:
        message.channel === 'email'
          ? `hello@${demo.configuration.market}.invalid`
          : undefined,
      ownerId: chance.pick(['demo:3', 'demo:27', 'demo:54']),
      sent: isSent ? Math.round(chance.mostlyLow(200, 60_000)) : 0,
      opened: isSent ? chance.between(isUsual ? 55 : 18, isUsual ? 82 : 42) : 0,
      clicked: isSent ? chance.between(isUsual ? 12 : 1, isUsual ? 34 : 9) : 0,
      updatedAt: demo.at(-chance.mostlyLow(1, 200)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
