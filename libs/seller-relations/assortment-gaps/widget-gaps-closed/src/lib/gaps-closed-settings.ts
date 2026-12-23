import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGapsClosedOptions } from './gaps-closed-options';

/** What the studio asks about “Gaps closed”. */
export const gapsclosedSettings = widgetSettings(readGapsClosedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
