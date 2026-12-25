import { widgetSettings } from '@marketplace/core/widgets/util';
import { readScratchCardOptions } from './scratch-card-options';

/** What the studio asks about “Scratch card”. */
export const scratchCardSettings = widgetSettings(readScratchCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What to choose from',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
