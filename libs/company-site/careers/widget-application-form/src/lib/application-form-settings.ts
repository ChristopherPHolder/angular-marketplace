import { widgetSettings } from '@marketplace/core/widgets/util';
import { readApplicationFormOptions } from './application-form-options';

/** What the studio asks about “Application form”. */
export const applicationFormSettings = widgetSettings(
  readApplicationFormOptions,
  [
    {
      name: 'answerDays',
      label: 'Days until everybody has an answer',
      type: 'number',
      min: 1,
      max: 60,
    },
    {
      name: 'promise',
      label: 'What happens to an application',
      type: 'long-text',
    },
  ],
);
