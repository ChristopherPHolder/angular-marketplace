import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
  notificationTitle,
} from '@marketplace/entities/notification/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load notifications, and what is worth knowing about each. */
export const notificationData = recordData<Notification>({
  loader: NotificationLoader,
  repository: NotificationRepository,
  label: 'Notification',
  failed: 'We couldn’t load the notifications',
  titleOf: notificationTitle,
  sort: '-sentAt',
  statuses: NOTIFICATION_STATUSES,
  choices: {
    status: NOTIFICATION_STATUSES,
    tone: NOTIFICATION_TONE_OPTIONS,
    channel: NOTIFICATION_CHANNEL_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'tone', label: 'Tone', kind: 'choice' },
    { name: 'sentAt', label: 'Sent', kind: 'date' },
  ],
});
