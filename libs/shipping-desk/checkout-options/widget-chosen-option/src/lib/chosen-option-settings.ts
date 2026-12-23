import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChosenOptionOptions } from './chosen-option-options';

/** What the studio asks about “Chosen option”. */
export const chosenoptionSettings = widgetSettings(readChosenOptionOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
