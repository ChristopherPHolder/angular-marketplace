import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAnnouncementBarOptions } from './announcement-bar-options';

/** What the studio asks about “Announcement bar”. */
export const announcementbarSettings = widgetSettings(
  readAnnouncementBarOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
