import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMatchScoreOptions } from './match-score-options';

/** What the studio asks about “Match score”. */
export const matchscoreSettings = widgetSettings(readMatchScoreOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'parts',
    label: 'What counts',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'share', label: 'Share', type: 'number', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
