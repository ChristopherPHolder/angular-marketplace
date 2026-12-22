/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ConversationOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ConversationStatus = 'open' | 'archived' | 'blocked';

/** In the order things usually go. */
export const CONVERSATION_STATUSES: readonly ConversationOption<ConversationStatus>[] =
  [
    { value: 'open', label: 'Open', tone: 'success' },
    { value: 'archived', label: 'Archived', tone: 'neutral' },
    { value: 'blocked', label: 'Blocked', tone: 'danger' },
  ];

export type ConversationKind = 'private' | 'support' | 'forum' | 'assistant';

export const CONVERSATION_KIND_OPTIONS: readonly ConversationOption<ConversationKind>[] =
  [
    { value: 'private', label: 'Private', tone: 'neutral' },
    { value: 'support', label: 'Support', tone: 'primary' },
    { value: 'forum', label: 'Forum', tone: 'neutral' },
    { value: 'assistant', label: 'Assistant', tone: 'success' },
  ];

/** How to show an answer: `conversationOption(CONVERSATION_STATUSES, conversation.status)`. */
export function conversationOption<Value extends string>(
  options: readonly ConversationOption<Value>[],
  value: Value,
): ConversationOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
