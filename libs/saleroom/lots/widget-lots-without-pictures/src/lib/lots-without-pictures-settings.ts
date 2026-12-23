import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLotsWithoutPicturesOptions } from './lots-without-pictures-options';

/** What the studio asks about “Lots without pictures”. */
export const lotswithoutpicturesSettings = widgetSettings(
  readLotsWithoutPicturesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
