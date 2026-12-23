import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnreadBulletinsOptions } from './unread-bulletins-options';

/** What the studio asks about “Unread bulletins”. */
export const unreadbulletinsSettings = widgetSettings(
  readUnreadBulletinsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'bulletin', label: 'Bulletin', type: 'text', required: true },
        { name: 'sent', label: 'Sent', type: 'text', required: true },
        { name: 'unread', label: 'Unread', type: 'text', required: true },
      ],
    },
  ],
);
