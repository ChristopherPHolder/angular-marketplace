import { widgetSettings } from '@marketplace/core/widgets/util';
import { readJobDescriptionOptions } from './job-description-options';

/** What the studio asks about “Job description”. */
export const jobDescriptionSettings = widgetSettings(
  readJobDescriptionOptions,
  [
    { name: 'showsManager', label: 'Say who decides', type: 'yes-no' },
    {
      name: 'applyTo',
      label: 'Email address for applications, without the form',
      type: 'text',
    },
    {
      name: 'applyHint',
      label: 'How to apply without the form',
      type: 'long-text',
    },
  ],
);
