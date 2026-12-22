import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMilestonesOptions } from './milestones-options';

/** What the studio asks about “Milestones”. */
export const milestonesSettings = widgetSettings(readMilestonesOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  {
    name: 'milestones',
    label: 'Milestones, from the first to the last',
    type: 'rows',
    columns: [
      { name: 'on', label: 'Year or date', type: 'text', required: true },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'What happened', type: 'text', required: true },
      { name: 'picture', label: 'Picture', type: 'text' },
      { name: 'shows', label: 'What one sees on it', type: 'text' },
    ],
  },
]);
