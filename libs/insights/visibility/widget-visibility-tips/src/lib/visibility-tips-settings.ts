import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVisibilityTipsOptions } from './visibility-tips-options';

/** What the studio asks about “Visibility tips”. */
export const visibilitytipsSettings = widgetSettings(
  readVisibilityTipsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Tips',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
