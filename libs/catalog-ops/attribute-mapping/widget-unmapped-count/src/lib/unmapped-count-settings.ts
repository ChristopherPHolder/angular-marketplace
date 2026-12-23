import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnmappedCountOptions } from './unmapped-count-options';

/** What the studio asks about “Unmapped count”. */
export const unmappedcountSettings = widgetSettings(readUnmappedCountOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
