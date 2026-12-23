import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readToDoListOptions } from './to-do-list-options';

/** What the studio asks about “To-do list”. */
export const todolistSettings = widgetSettings(readToDoListOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'onlyUrgent', label: 'Only what is urgent', type: 'yes-no' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
