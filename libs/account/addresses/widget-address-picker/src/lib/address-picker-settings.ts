import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAddressPickerOptions } from './address-picker-options';

/** What the studio asks about “Address picker”. */
export const addressPickerSettings = widgetSettings(readAddressPickerOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'form', label: 'The form it fills in', type: 'text' },
]);
