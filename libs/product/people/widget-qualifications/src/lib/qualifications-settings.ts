import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQualificationsOptions } from './qualifications-options';

/** What the studio asks about “Qualifications”. */
export const qualificationsSettings = widgetSettings(
  readQualificationsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
