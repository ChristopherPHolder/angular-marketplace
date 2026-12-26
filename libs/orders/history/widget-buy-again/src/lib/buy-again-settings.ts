import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBuyAgainOptions } from './buy-again-options';

/** What the studio asks about “Buy again”. */
export const buyAgainSettings = widgetSettings(readBuyAgainOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
