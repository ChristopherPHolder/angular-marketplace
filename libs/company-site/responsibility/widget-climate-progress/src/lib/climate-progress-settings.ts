import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClimateProgressOptions } from './climate-progress-options';

/** What the studio asks about “Climate progress”. */
export const climateProgressSettings = widgetSettings(
  readClimateProgressOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'target',
      label: 'What it takes',
      type: 'number',
      min: 1,
      max: 10000,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
