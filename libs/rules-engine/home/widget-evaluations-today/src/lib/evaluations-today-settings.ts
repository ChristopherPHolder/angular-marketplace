import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEvaluationsTodayOptions } from './evaluations-today-options';

/** What the studio asks about “Evaluations today”. */
export const evaluationstodaySettings = widgetSettings(
  readEvaluationsTodayOptions,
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
