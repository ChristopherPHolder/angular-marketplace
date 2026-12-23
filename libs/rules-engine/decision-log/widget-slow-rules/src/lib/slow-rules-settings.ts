import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSlowRulesOptions } from './slow-rules-options';

/** What the studio asks about “Slow rules”. */
export const slowrulesSettings = widgetSettings(readSlowRulesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
