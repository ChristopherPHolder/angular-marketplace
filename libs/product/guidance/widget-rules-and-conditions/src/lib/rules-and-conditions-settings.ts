import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRulesAndConditionsOptions } from './rules-and-conditions-options';

/** What the studio asks about “Rules and conditions”. */
export const rulesandconditionsSettings = widgetSettings(
  readRulesAndConditionsOptions,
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
