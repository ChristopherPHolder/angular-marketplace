import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSetupStepsOptions } from './setup-steps-options';

/** What the studio asks about “Setup steps”. */
export const setupstepsSettings = widgetSettings(readSetupStepsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
