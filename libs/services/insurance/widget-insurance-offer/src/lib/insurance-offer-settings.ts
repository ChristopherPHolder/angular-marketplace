import { widgetSettings } from '@marketplace/core/widgets/util';
import { readInsuranceOfferOptions } from './insurance-offer-options';

/** What the studio asks about “Insurance offer”. */
export const insuranceOfferSettings = widgetSettings(
  readInsuranceOfferOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'from',
      label: 'Only for prices from',
      type: 'number',
      min: 0,
      max: 1_000_000,
    },
  ],
);
