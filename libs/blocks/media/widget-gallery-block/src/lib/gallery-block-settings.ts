import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGalleryBlockOptions } from './gallery-block-options';

/** What the studio asks about “Gallery block”. */
export const galleryBlockSettings = widgetSettings(readGalleryBlockOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'pictures',
    label: 'Pictures',
    type: 'rows',
    columns: [
      { name: 'address', label: 'Address', type: 'text', required: true },
      { name: 'shows', label: 'Shows', type: 'text', required: true },
    ],
  },
]);
