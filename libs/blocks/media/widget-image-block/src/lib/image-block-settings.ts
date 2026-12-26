import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readImageBlockOptions } from './image-block-options';

/** What the studio asks about “Image block”. */
export const imageBlockSettings = widgetSettings(readImageBlockOptions, [
  {
    name: 'pictures',
    label: 'Picture',
    type: 'rows',
    columns: [
      { name: 'address', label: 'Address', type: 'text', required: true },
      { name: 'shows', label: 'Shows', type: 'text', required: true },
      { name: 'width', label: 'Width in pixels', type: 'number' },
      { name: 'height', label: 'Height in pixels', type: 'number' },
    ],
  },
  { name: 'caption', label: 'Line below it', type: 'text' },
  { name: 'link', label: 'Where a click leads', type: 'text' },
  {
    name: 'shape',
    label: 'Shape',
    type: 'choice',
    options: toOptions(['as it is', 'wide', 'square', 'tall']),
  },
]);
