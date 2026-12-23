import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTracesStoredOptions } from './traces-stored-options';

/** What the studio asks about “Traces stored”. */
export const tracesstoredSettings = widgetSettings(readTracesStoredOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
