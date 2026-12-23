import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpenJobsOptions } from './open-jobs-options';

/** What the studio asks about “Open jobs”. */
export const openJobsSettings = widgetSettings(readOpenJobsOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  {
    name: 'newDays',
    label: 'How long a job is new',
    type: 'number',
    min: 0,
    max: 60,
  },
  {
    name: 'lastDays',
    label: 'When to say how long is left',
    type: 'number',
    min: 0,
    max: 60,
  },
]);
