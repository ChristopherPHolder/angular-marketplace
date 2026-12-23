import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuestionOfTheDayOptions } from './question-of-the-day-options';

/** What the studio asks about “Question of the day”. */
export const questionofthedaySettings = widgetSettings(
  readQuestionOfTheDayOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
