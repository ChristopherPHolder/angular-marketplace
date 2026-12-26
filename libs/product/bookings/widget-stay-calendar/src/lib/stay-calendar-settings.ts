import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStayCalendarOptions } from './stay-calendar-options';

/** What the studio asks about “Stay calendar”. */
export const stayCalendarSettings = widgetSettings(readStayCalendarOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'attribute',
    label: 'Attribute that holds the taken days',
    type: 'text',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
