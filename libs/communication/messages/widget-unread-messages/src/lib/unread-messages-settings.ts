import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnreadMessagesOptions } from './unread-messages-options';

/** What the studio asks about “Unread messages”. */
export const unreadmessagesSettings = widgetSettings(
  readUnreadMessagesOptions,
  [{ name: 'title', label: 'Heading', type: 'text' }],
);
