import { widgetSettings } from '@marketplace/core/widgets/util';
import { readJobsLikeThisOptions } from './jobs-like-this-options';

/** What the studio asks about “Jobs like this”. */
export const jobsLikeThisSettings = widgetSettings(readJobsLikeThisOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 1, max: 12 },
]);
