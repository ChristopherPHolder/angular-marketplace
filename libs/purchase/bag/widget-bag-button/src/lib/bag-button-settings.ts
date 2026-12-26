import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBagButtonOptions } from './bag-button-options';

/** What the studio asks about “Bag button”. */
export const bagButtonSettings = widgetSettings(readBagButtonOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
