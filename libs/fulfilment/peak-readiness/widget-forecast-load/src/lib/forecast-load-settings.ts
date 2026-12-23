import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readForecastLoadOptions } from './forecast-load-options';

/** What the studio asks about “Forecast load”. */
export const forecastloadSettings = widgetSettings(readForecastLoadOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
