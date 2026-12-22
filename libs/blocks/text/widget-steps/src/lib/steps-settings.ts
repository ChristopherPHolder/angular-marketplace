import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStepsOptions } from './steps-options';

/** What the studio asks about “Steps”. */
export const stepsSettings = widgetSettings(readStepsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
      { name: 'picture', label: 'Picture', type: 'text' },
      { name: 'shows', label: 'Shows', type: 'text' },
    ],
  },
]);
