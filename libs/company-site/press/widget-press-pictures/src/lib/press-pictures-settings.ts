import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPressPicturesOptions } from './press-pictures-options';

/** What the studio asks about “Press pictures”. */
export const pressPicturesSettings = widgetSettings(readPressPicturesOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What people may do with them', type: 'long-text' },
  { name: 'folder', label: 'Folder in the media library', type: 'text' },
]);
