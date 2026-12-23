import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStoreLocatorOptions } from './store-locator-options';

/** What the studio asks about “Store locator”. */
export const storelocatorSettings = widgetSettings(readStoreLocatorOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  {
    name: 'asksPosition',
    label: 'Offer to use where somebody is',
    type: 'yes-no',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
