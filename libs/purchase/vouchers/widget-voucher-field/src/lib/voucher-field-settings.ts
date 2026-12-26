import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVoucherFieldOptions } from './voucher-field-options';

/** What the studio asks about “Voucher field”. */
export const voucherFieldSettings = widgetSettings(readVoucherFieldOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says above the form', type: 'text' },
  { name: 'submit', label: 'Text of the button', type: 'text' },
  { name: 'thanks', label: 'What it says afterwards', type: 'text' },
]);
