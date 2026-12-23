import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTranslationProgressOptions } from './translation-progress-options';

/** What the studio asks about “Translation progress”. */
export const translationprogressSettings = widgetSettings(
  readTranslationProgressOptions,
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
