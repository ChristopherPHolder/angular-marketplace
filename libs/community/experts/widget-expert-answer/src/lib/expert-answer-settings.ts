import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExpertAnswerOptions } from './expert-answer-options';

/** What the studio asks about “Expert answer”. */
export const expertanswerSettings = widgetSettings(readExpertAnswerOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
