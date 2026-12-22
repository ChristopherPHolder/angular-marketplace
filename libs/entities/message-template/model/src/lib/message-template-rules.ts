import { wordsOfBlocks } from '@marketplace/core/editor/util';
import type { MessageTemplate } from './message-template';
import type { MessageTemplateStatus } from './message-template-options';

/** What to call one, in a list or a page title. */
export function messageTemplateTitle(messageTemplate: MessageTemplate): string {
  return messageTemplate.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<MessageTemplateStatus, readonly MessageTemplateStatus[]>
> = {
  draft: ['review', 'active', 'archived'],
  review: ['draft', 'active'],
  active: ['paused'],
  paused: ['draft', 'active', 'archived'],
  archived: ['draft'],
};

const OPEN: readonly MessageTemplateStatus[] = [
  'draft',
  'review',
  'paused',
  'archived',
];

export function nextMessageTemplateStatuses({
  status,
}: Pick<MessageTemplate, 'status'>): readonly MessageTemplateStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canMessageTemplateBecome(
  { status }: Pick<MessageTemplate, 'status'>,
  next: MessageTemplateStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isMessageTemplateOpen({
  status,
}: Pick<MessageTemplate, 'status'>): boolean {
  return OPEN.includes(status);
}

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
