import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPickedOptions } from './picked-options';

/** What the studio asks about “Picked for your group”. */
export const pickedforyourgroupSettings = widgetSettings(readPickedOptions, [
  {
    name: 'count',
    label: 'How many at most',
    type: 'number',
    min: 1,
    max: 24,
  },
]);
