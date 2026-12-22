import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVideoHeroOptions } from './video-hero-options';

/** What the studio asks about “Video hero”. */
export const videoheroSettings = widgetSettings(readVideoHeroOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'video',
    label: 'Address of the video, or empty for only the picture',
    type: 'text',
  },
  {
    name: 'pictures',
    label: 'Picture',
    type: 'rows',
    columns: [
      { name: 'address', label: 'Address', type: 'text', required: true },
      { name: 'shows', label: 'Shows', type: 'text', required: true },
    ],
  },
]);
