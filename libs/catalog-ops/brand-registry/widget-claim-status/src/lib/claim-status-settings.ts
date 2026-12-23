import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClaimStatusOptions } from './claim-status-options';

/** What the studio asks about “Claim status”. */
export const claimstatusSettings = widgetSettings(readClaimStatusOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
