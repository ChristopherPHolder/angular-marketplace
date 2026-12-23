import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSetupChecklistOptions } from './setup-checklist-options';

/** What the studio asks about “Setup checklist”. */
export const setupchecklistSettings = widgetSettings(
  readSetupChecklistOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenComplete',
      label: 'When everything is done',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
    {
      name: 'invitesOthers',
      label: 'Ask people without a shop to open one',
      type: 'yes-no',
    },
  ],
);
