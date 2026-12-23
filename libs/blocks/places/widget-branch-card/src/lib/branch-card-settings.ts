import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBranchCardOptions } from './branch-card-options';

/** What the studio asks about “Branch card”. */
export const branchcardSettings = widgetSettings(readBranchCardOptions, [
  {
    name: 'store',
    label: 'Which store, by its id, or empty for the first',
    type: 'text',
  },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
