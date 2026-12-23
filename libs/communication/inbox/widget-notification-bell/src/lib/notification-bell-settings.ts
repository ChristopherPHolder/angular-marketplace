import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNotificationBellOptions } from './notification-bell-options';

/** What the studio asks about “Notification bell”. */
export const notificationbellSettings = widgetSettings(
  readNotificationBellOptions,
  [{ name: 'title', label: 'Heading', type: 'text' }],
);
