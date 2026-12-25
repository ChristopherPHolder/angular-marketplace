import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const MESSAGE_TEMPLATE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review', 'active', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'Waiting for approval',
    tone: 'warning',
    next: ['draft', 'active'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'active',
    label: 'Being sent',
    tone: 'success',
    next: ['paused'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['draft', 'active', 'archived'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['draft'],
    isOpen: true,
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type MessageTemplateStatus = ChoiceIn<typeof MESSAGE_TEMPLATE_STATUSES>;

export const MESSAGE_TEMPLATE_PURPOSE_OPTIONS = [
  { value: 'order', label: 'Order', tone: 'primary' },
  { value: 'account', label: 'Account', tone: 'neutral' },
  { value: 'reminder', label: 'Reminder', tone: 'neutral' },
  { value: 'news', label: 'News', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type MessageTemplatePurpose = ChoiceIn<
  typeof MESSAGE_TEMPLATE_PURPOSE_OPTIONS
>;

export const MESSAGE_TEMPLATE_CHANNEL_OPTIONS = [
  { value: 'email', label: 'Email', tone: 'neutral' },
  { value: 'push', label: 'Push message', tone: 'neutral' },
  { value: 'text-message', label: 'Text message', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MessageTemplateChannel = ChoiceIn<
  typeof MESSAGE_TEMPLATE_CHANNEL_OPTIONS
>;
