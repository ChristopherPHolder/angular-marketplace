import { ContentBlock, fromPlainText } from '@marketplace/core/editor/util';
import type { Language } from './languages';
import { MESSAGE_WORDS, MessageWords } from './message-words';
import { say } from './say';

/** Something a market sends by itself. */
export interface MadeUpMessage {
  readonly topic: string;
  readonly purpose: MessageWords['purpose'];
  readonly channel: 'email' | 'push' | 'text-message';
  readonly name: string;
  readonly subject: string;
  readonly preview?: string;
  readonly blocks: readonly ContentBlock[];
}

/** Emails first, then the short versions of those that have one. */
const SENT: readonly (readonly [
  words: MessageWords,
  channel: MadeUpMessage['channel'],
])[] = [
  ...MESSAGE_WORDS.map((words) => [words, 'email'] as const),
  ...(['push', 'text-message'] as const).flatMap((channel) =>
    MESSAGE_WORDS.filter(({ short }) => short).map(
      (words) => [words, channel] as const,
    ),
  ),
];
export const MADE_UP_MESSAGES = SENT.length;

export function messageAbout(
  language: Language,
  number: number,
): MadeUpMessage {
  const [
    {
      topic,
      purpose,
      name,
      subject,
      preview,
      text,
      short = text,
      button,
      note,
    },
    channel,
  ] = SENT[number];
  const tell = (said: MessageWords['text']) => say(said, language);
  const about = {
    topic,
    purpose,
    channel,
    name: tell(name),
    subject: tell(subject),
  };
  if (channel !== 'email') {
    return {
      ...about,
      blocks: [{ id: 'b1', kind: 'text', text: fromPlainText(tell(short)) }],
    };
  }
  const blocks: ContentBlock[] = [
    { id: 'b1', kind: 'heading', title: tell(subject), level: 2 },
    { id: 'b2', kind: 'text', text: fromPlainText(tell(text)) },
  ];
  if (button)
    blocks.push({
      id: 'b3',
      kind: 'button',
      label: tell(button[0]),
      link: button[1],
    });
  if (note)
    blocks.push({
      id: 'b4',
      kind: 'notice',
      tone: 'info',
      title: tell(note[0]),
      text: tell(note[1]),
    });
  return { ...about, preview: tell(preview), blocks };
}
