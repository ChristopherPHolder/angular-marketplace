import { widgetSettings } from '@marketplace/core/widgets/util';
import { readImageBannerOptions } from './image-banner-options';

/** What the studio asks about “Image banner”. */
export const imageBannerSettings = widgetSettings(readImageBannerOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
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
