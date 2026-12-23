import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFadingInterestsOptions } from './fading-interests-options';

/** What the studio asks about “Fading interests”. */
export const fadinginterestsSettings = widgetSettings(
  readFadingInterestsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Points',
      type: 'rows',
      columns: [
        { name: 'label', label: 'Label', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'number', required: true },
      ],
    },
  ],
);
