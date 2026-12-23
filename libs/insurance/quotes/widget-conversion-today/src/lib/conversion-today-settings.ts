import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConversionTodayOptions } from './conversion-today-options';

/** What the studio asks about “Conversion today”. */
export const conversiontodaySettings = widgetSettings(
  readConversionTodayOptions,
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
