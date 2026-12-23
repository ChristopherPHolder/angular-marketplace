import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuickOrderOptions } from './quick-order-options';

/** What the studio asks about “Quick order”. */
export const quickorderSettings = widgetSettings(readQuickOrderOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says above the form', type: 'text' },
  { name: 'submit', label: 'Text of the button', type: 'text' },
  { name: 'thanks', label: 'What it says afterwards', type: 'text' },
]);
