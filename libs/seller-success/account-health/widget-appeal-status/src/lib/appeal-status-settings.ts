import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAppealStatusOptions } from './appeal-status-options';

/** What the studio asks about “Appeal status”. */
export const appealstatusSettings = widgetSettings(readAppealStatusOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
