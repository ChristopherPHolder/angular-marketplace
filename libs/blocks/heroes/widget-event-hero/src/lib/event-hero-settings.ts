import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEventHeroOptions } from './event-hero-options';

/** What the studio asks about “Event hero”. */
export const eventheroSettings = widgetSettings(readEventHeroOptions, [
  { name: 'label', label: 'Text of the button', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
