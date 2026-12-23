import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRentalPriceOptions } from './rental-price-options';

/** What the studio asks about “Rental price”. */
export const rentalPriceSettings = widgetSettings(readRentalPriceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'showDeposit', label: 'Show the deposit', type: 'switch' },
]);
