import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBenchmarkCardOptions } from './benchmark-card-options';

/** What the studio asks about “Benchmark card”. */
export const benchmarkCardSettings = widgetSettings(readBenchmarkCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
