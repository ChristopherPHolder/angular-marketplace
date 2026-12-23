import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPhotoTipsOptions } from './photo-tips-options';

/** What the studio asks about “Photo tips”. */
export const phototipsSettings = widgetSettings(readPhotoTipsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'most', label: 'How many at most', type: 'number', min: 1, max: 6 },
]);
