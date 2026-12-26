import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAudioBlockOptions } from './audio-block-options';

/** What the studio asks about “Audio block”. */
export const audioBlockSettings = widgetSettings(readAudioBlockOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'audio', label: 'Address of the sound', type: 'text' },
  { name: 'transcript', label: 'Where one can read it instead', type: 'text' },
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
