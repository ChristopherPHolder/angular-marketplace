import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConditionSummaryOptions } from './condition-summary-options';

/** What the studio asks about “Condition summary”. */
export const conditionSummarySettings = widgetSettings(
  readConditionSummaryOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'attribute',
      label: 'Attribute that holds the value',
      type: 'text',
    },
    {
      name: 'levels',
      label: 'Levels, the lowest first',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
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
