import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRetentionGridOptions } from './retention-grid-options';

/** What the studio asks about “Retention grid”. */
export const retentiongridSettings = widgetSettings(readRetentionGridOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'metric',
    label: 'Which number',
    type: 'choice',
    options: toOptions(['returning', 'sign-ups']),
  },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
