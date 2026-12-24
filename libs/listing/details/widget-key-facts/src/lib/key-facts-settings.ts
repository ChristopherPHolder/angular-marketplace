import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readKeyFactsOptions } from './key-facts-options';

/** What the studio asks about “Key facts”. */
export const keyfactsSettings = widgetSettings(readKeyFactsOptions, [
  { name: 'title', label: 'Heading for screen readers', type: 'text' },
  { name: 'count', label: 'How many facts', type: 'number', min: 2, max: 12 },
  {
    name: 'attributes',
    label: 'Which facts, instead of those on a card',
    help: 'Names from the catalog, one per line.',
    type: 'long-text',
  },
  {
    name: 'labelled',
    label: 'For “chips”: facts that say what they are',
    help: 'Names from the catalog, one per line.',
    type: 'long-text',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
