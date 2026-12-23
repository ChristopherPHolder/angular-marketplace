import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFreeShippingGapOptions } from './free-shipping-gap-options';

/** What the studio asks about “Free shipping gap”. */
export const freeshippinggapSettings = widgetSettings(
  readFreeShippingGapOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
