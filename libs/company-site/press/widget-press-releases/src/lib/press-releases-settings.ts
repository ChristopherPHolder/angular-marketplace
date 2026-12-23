import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPressReleasesOptions } from './press-releases-options';

/** What the studio asks about “Press releases”. */
export const pressReleasesSettings = widgetSettings(readPressReleasesOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many at once', type: 'number', min: 4, max: 50 },
]);
