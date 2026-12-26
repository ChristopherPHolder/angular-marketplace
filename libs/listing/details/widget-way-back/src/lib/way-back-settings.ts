import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWayBackOptions } from './way-back-options';

/** What the studio asks about “Way back”. */
export const waybackSettings = widgetSettings(readWayBackOptions, [
  {
    name: 'attributes',
    label: 'Answers that are a step, from wide to narrow',
    help: 'Names from the catalog, one per line.',
    type: 'long-text',
  },
  {
    name: 'share',
    label: 'Where to share it',
    type: 'choices',
    options: toOptions(['facebook', 'x', 'whatsapp']),
  },
]);
