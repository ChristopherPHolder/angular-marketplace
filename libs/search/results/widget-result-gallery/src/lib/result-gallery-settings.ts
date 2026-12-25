import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultGalleryOptions } from './result-gallery-options';

/** What the studio asks about “Result gallery”. */
export const resultGallerySettings = widgetSettings(readResultGalleryOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
