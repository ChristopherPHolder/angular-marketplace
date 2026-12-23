import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNewApplicantsOptions } from './new-applicants-options';

/** What the studio asks about “New applicants”. */
export const newApplicantsSettings = widgetSettings(readNewApplicantsOptions, [
  { name: 'title', label: 'Title', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 1, max: 12 },
]);
