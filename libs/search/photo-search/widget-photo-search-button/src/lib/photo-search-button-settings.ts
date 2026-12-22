import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPhotoSearchButtonOptions } from './photo-search-button-options';

/** What the studio asks about “Photo search button”. */
export const photosearchbuttonSettings = widgetSettings(
  readPhotoSearchButtonOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
);
