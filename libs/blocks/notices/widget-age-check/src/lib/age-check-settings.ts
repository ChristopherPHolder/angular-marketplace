import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAgeCheckOptions } from './age-check-options';

/** What the studio asks about “Age check”. */
export const ageCheckSettings = widgetSettings(readAgeCheckOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  {
    name: 'age',
    label: 'How old one has to be',
    type: 'number',
    min: 12,
    max: 25,
  },
  {
    name: 'elsewhere',
    label: 'Where younger people can go instead, or empty for the start page',
    type: 'text',
  },
]);
