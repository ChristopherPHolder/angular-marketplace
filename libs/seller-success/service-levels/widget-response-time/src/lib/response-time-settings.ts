import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResponseTimeOptions } from './response-time-options';

/** What the studio asks about “Response time”. */
export const responseTimeSettings = widgetSettings(readResponseTimeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'hours',
    label: 'Hours until you answer at first',
    type: 'number',
    min: 1,
    max: 96,
  },
  {
    name: 'messages',
    label: 'Messages a week at first',
    type: 'number',
    min: 1,
    max: 500,
  },
]);
