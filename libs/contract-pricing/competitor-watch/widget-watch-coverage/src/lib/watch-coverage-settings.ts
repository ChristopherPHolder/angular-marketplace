import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWatchCoverageOptions } from './watch-coverage-options';

/** What the studio asks about “Watch coverage”. */
export const watchcoverageSettings = widgetSettings(readWatchCoverageOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
