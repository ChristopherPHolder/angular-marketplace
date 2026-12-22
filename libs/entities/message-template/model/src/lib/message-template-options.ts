/** One of a few answers. The label is in English, for the `text` pipe. */
export interface MessageTemplateOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type MessageTemplateStatus =
  | 'draft'
  | 'review'
  | 'active'
  | 'paused'
  | 'archived';

/** In the order things usually go. */
export const MESSAGE_TEMPLATE_STATUSES: readonly MessageTemplateOption<MessageTemplateStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'review', label: 'Waiting for approval', tone: 'warning' },
    { value: 'active', label: 'Being sent', tone: 'success' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
    { value: 'archived', label: 'Archived', tone: 'neutral' },
  ];

export type MessageTemplatePurpose = 'order' | 'account' | 'reminder' | 'news';

export const MESSAGE_TEMPLATE_PURPOSE_OPTIONS: readonly MessageTemplateOption<MessageTemplatePurpose>[] =
  [
    { value: 'order', label: 'Order', tone: 'primary' },
    { value: 'account', label: 'Account', tone: 'neutral' },
    { value: 'reminder', label: 'Reminder', tone: 'neutral' },
    { value: 'news', label: 'News', tone: 'success' },
  ];

export type MessageTemplateChannel = 'email' | 'push' | 'text-message';

export const MESSAGE_TEMPLATE_CHANNEL_OPTIONS: readonly MessageTemplateOption<MessageTemplateChannel>[] =
  [
    { value: 'email', label: 'Email', tone: 'neutral' },
    { value: 'push', label: 'Push message', tone: 'neutral' },
    { value: 'text-message', label: 'Text message', tone: 'neutral' },
  ];

/** How to show an answer: `messageTemplateOption(MESSAGE_TEMPLATE_STATUSES, messageTemplate.status)`. */
export function messageTemplateOption<Value extends string>(
  options: readonly MessageTemplateOption<Value>[],
  value: Value,
): MessageTemplateOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
