import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEventsClosingSoonOptions } from './events-closing-soon-options';

/** What the studio asks about “Events closing soon”. */
export const eventsclosingsoonSettings = widgetSettings(
  readEventsClosingSoonOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
