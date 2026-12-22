import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReturnEligibilityOptions } from './return-eligibility-options';

/** What the studio asks about “Return eligibility”. */
export const returneligibilitySettings = widgetSettings(
  readReturnEligibilityOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'levels',
      label: 'Levels, the lowest first',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
        { name: 'from', label: 'From', type: 'number', required: true },
      ],
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
