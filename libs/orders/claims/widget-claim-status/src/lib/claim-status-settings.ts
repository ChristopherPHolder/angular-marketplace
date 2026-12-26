import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClaimStatusOptions } from './claim-status-options';

/** What the studio asks about “Claim status”. */
export const claimStatusSettings = widgetSettings(readClaimStatusOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
