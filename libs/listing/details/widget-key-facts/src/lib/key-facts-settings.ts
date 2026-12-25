import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readKeyFactsOptions } from './key-facts-options';

/** What the studio asks about “Key facts”. */
export const keyFactsSettings = widgetSettings(readKeyFactsOptions, [
  { name: 'title', label: 'Heading for screen readers', type: 'text' },
  { name: 'count', label: 'How many facts', type: 'number', min: 2, max: 12 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
