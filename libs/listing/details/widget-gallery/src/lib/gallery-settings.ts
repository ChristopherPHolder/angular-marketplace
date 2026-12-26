import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGalleryOptions } from './gallery-options';

/** What the studio asks about “Gallery”. */
export const gallerySettings = widgetSettings(readGalleryOptions, [
  {
    name: 'ratio',
    label: 'Shape of the pictures',
    type: 'choice',
    options: toOptions(['4 / 3', '3 / 2', '1', '16 / 9', '3 / 4']),
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
