import { wordsOfBlocks } from '@marketplace/core/editor/util';
import type { MessageTemplate } from './message-template';

/** The words somebody fills in when it is sent, such as `firstName`, each of them once. */
export function placeholdersIn(
  message: Pick<MessageTemplate, 'subject' | 'preview' | 'blocks'>,
): readonly string[] {
  // Links have some as well, and those aren't among the words.
  const all = [
    message.subject,
    message.preview ?? '',
    wordsOfBlocks(message.blocks),
    JSON.stringify(message.blocks),
  ].join(' ');
  return [...new Set([...all.matchAll(/\{(\w+)\}/g)].map(([, name]) => name))];
}

/** One that isn't known stays, so whoever tests it sees what is missing. */
export function fillInMessage(
  text: string,
  values: Readonly<Record<string, string>>,
): string {
  return text.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
}

/** What still fits into one text message. */
const SHORT = 160;

/** Why it can't be like this. */
export function messageProblem({
  status,
  subject,
  blocks,
  channel,
}: MessageTemplate): string | undefined {
  if (status === 'draft' || status === 'archived') return undefined;
  if (!blocks.length) return 'There is nothing in it yet';
  if (channel === 'email' && !subject.trim()) return 'It needs a subject';
  if (channel === 'text-message' && wordsOfBlocks(blocks).length > SHORT * 3)
    return 'Too long for a text message';
  return undefined;
}
