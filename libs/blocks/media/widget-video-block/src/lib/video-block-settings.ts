import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVideoBlockOptions } from './video-block-options';

/** What the studio asks about “Video block”. */
export const videoblockSettings = widgetSettings(readVideoBlockOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'video', label: 'Address of the video', type: 'text' },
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
