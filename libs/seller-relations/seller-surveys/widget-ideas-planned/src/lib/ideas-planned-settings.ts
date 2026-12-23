import { widgetSettings } from '@marketplace/core/widgets/util';
import { readIdeasPlannedOptions } from './ideas-planned-options';

/** What the studio asks about “Ideas planned”. */
export const ideasplannedSettings = widgetSettings(readIdeasPlannedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'idea', label: 'Idea', type: 'text', required: true },
      { name: 'state', label: 'State', type: 'text', required: true },
      { name: 'when', label: 'When', type: 'text', required: true },
    ],
  },
]);
