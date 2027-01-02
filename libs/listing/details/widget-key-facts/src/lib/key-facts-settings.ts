import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readKeyFactsOptions } from './key-facts-options';

/** What the studio asks about “Key facts”. */
export const keyFactsSettings = widgetSettings(readKeyFactsOptions, [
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
    name: 'drawings',
    label: 'For “to scale”: a drawing from the side for each answer',
    type: 'rows',
    columns: [
      { name: 'answer', label: 'Answer', type: 'text', required: true },
      { name: 'picture', label: 'Picture', type: 'text', required: true },
    ],
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
