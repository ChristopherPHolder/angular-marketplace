import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExpressCheckoutOptions } from './express-checkout-options';

/** What the studio asks about “Express checkout”. */
export const expresscheckoutSettings = widgetSettings(
  readExpressCheckoutOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
);
