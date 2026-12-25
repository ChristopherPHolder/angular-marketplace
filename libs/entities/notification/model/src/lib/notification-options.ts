import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const NOTIFICATION_STATUSES = [
  {
    value: 'unread',
    label: 'New',
    tone: 'primary',
    next: ['read', 'archived'],
    isOpen: true,
  },
  {
    value: 'read',
    label: 'Read',
    tone: 'neutral',
    next: ['unread', 'archived'],
    step: 'Mark as read',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['read'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type NotificationStatus = ChoiceIn<typeof NOTIFICATION_STATUSES>;

export const NOTIFICATION_TONE_OPTIONS = [
  { value: 'neutral', label: 'Neutral', tone: 'neutral' },
  { value: 'success', label: 'Good news', tone: 'success' },
  { value: 'warning', label: 'Attention', tone: 'warning' },
  { value: 'danger', label: 'Problem', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type NotificationTone = ChoiceIn<typeof NOTIFICATION_TONE_OPTIONS>;

export const NOTIFICATION_CHANNEL_OPTIONS = [
  { value: 'inbox', label: 'Inbox', tone: 'neutral' },
  { value: 'email', label: 'Email', tone: 'neutral' },
  { value: 'push', label: 'Push message', tone: 'neutral' },
  { value: 'text-message', label: 'Text message', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type NotificationChannel = ChoiceIn<typeof NOTIFICATION_CHANNEL_OPTIONS>;
