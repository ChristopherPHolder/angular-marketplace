/** One of a few answers. The label is in English, for the `text` pipe. */
export interface NotificationOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type NotificationStatus = 'unread' | 'read' | 'archived';

/** In the order things usually go. */
export const NOTIFICATION_STATUSES: readonly NotificationOption<NotificationStatus>[] =
  [
    { value: 'unread', label: 'New', tone: 'primary' },
    { value: 'read', label: 'Read', tone: 'neutral' },
    { value: 'archived', label: 'Archived', tone: 'neutral' },
  ];

export type NotificationTone = 'neutral' | 'success' | 'warning' | 'danger';

export const NOTIFICATION_TONE_OPTIONS: readonly NotificationOption<NotificationTone>[] =
  [
    { value: 'neutral', label: 'Neutral', tone: 'neutral' },
    { value: 'success', label: 'Good news', tone: 'success' },
    { value: 'warning', label: 'Attention', tone: 'warning' },
    { value: 'danger', label: 'Problem', tone: 'danger' },
  ];

export type NotificationChannel = 'inbox' | 'email' | 'push' | 'text-message';

export const NOTIFICATION_CHANNEL_OPTIONS: readonly NotificationOption<NotificationChannel>[] =
  [
    { value: 'inbox', label: 'Inbox', tone: 'neutral' },
    { value: 'email', label: 'Email', tone: 'neutral' },
    { value: 'push', label: 'Push message', tone: 'neutral' },
    { value: 'text-message', label: 'Text message', tone: 'neutral' },
  ];

/** How to show an answer: `notificationOption(NOTIFICATION_STATUSES, notification.status)`. */
export function notificationOption<Value extends string>(
  options: readonly NotificationOption<Value>[],
  value: Value,
): NotificationOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
