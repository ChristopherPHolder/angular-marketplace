import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPerformanceScoreOptions } from './performance-score-options';

/** What the studio asks about “Performance score”. */
export const performanceScoreSettings = widgetSettings(
  readPerformanceScoreOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
