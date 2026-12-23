import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWeightedRankingOptions } from './weighted-ranking-options';

/** What the studio asks about “Weighted ranking”. */
export const weightedrankingSettings = widgetSettings(
  readWeightedRankingOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'weight', label: 'Weight', type: 'number', required: true },
        { name: 'how', label: 'How', type: 'text', required: true },
      ],
    },
  ],
);
