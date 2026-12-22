import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSecurityCheckOptions } from './security-check-options';

/** What the studio asks about “Security check”. */
export const securityCheckSettings = widgetSettings(readSecurityCheckOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenDone',
    label: 'When there is nothing left to do',
    type: 'choice',
    options: toOptions(['say', 'hide']),
  },
]);
