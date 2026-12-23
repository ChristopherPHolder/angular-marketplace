import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStoryOfTheWeekOptions } from './story-of-the-week-options';

/** What the studio asks about “Story of the week”. */
export const storyoftheweekSettings = widgetSettings(
  readStoryOfTheWeekOptions,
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
