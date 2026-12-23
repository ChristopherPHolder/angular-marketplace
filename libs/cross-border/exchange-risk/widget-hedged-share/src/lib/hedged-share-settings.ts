import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHedgedShareOptions } from './hedged-share-options';

/** What the studio asks about “Hedged share”. */
export const hedgedshareSettings = widgetSettings(readHedgedShareOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
