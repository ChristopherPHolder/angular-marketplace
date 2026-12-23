import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHowWeHireOptions } from './how-we-hire-options';

/** What the studio asks about “How we hire”. */
export const howWeHireSettings = widgetSettings(readHowWeHireOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'days', label: 'Days it takes', type: 'number' },
      { name: 'text', label: 'What happens', type: 'text' },
    ],
  },
]);
