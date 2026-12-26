import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGoalProgressOptions } from './goal-progress-options';

/** What the studio asks about “Goal progress”. */
export const goalProgressSettings = widgetSettings(readGoalProgressOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the value', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 5000 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
