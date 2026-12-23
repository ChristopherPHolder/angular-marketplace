import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readProfileCompletenessOptions } from './profile-completeness-options';

/** What the studio asks about “Profile completeness”. */
export const profileCompletenessSettings = widgetSettings(
  readProfileCompletenessOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenDone',
      label: 'When there is nothing left to do',
      type: 'choice',
      options: toOptions(['say', 'hide']),
    },
  ],
);
