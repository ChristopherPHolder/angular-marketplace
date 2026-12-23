import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRiskyCombinationsOptions } from './risky-combinations-options';

/** What the studio asks about “Risky combinations”. */
export const riskycombinationsSettings = widgetSettings(
  readRiskyCombinationsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
