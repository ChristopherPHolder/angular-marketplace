import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEvaluatorProgressOptions } from './evaluator-progress-options';

/** What the studio asks about “Evaluator progress”. */
export const evaluatorprogressSettings = widgetSettings(
  readEvaluatorProgressOptions,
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
