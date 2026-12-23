import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTrialConversionOptions } from './trial-conversion-options';

/** What the studio asks about “Trial conversion”. */
export const trialconversionSettings = widgetSettings(
  readTrialConversionOptions,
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
