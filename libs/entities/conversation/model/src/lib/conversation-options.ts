import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CONVERSATION_STATUSES = [
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['archived', 'blocked'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['open'],
    step: 'Archive',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'danger',
    next: ['open'],
    step: 'Block',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ConversationStatus = ChoiceIn<typeof CONVERSATION_STATUSES>;

export const CONVERSATION_KIND_OPTIONS = [
  { value: 'private', label: 'Private', tone: 'neutral' },
  { value: 'support', label: 'Support', tone: 'primary' },
  { value: 'forum', label: 'Forum', tone: 'neutral' },
  { value: 'assistant', label: 'Assistant', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type ConversationKind = ChoiceIn<typeof CONVERSATION_KIND_OPTIONS>;
