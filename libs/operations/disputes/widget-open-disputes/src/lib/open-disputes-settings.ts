import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpenDisputesOptions } from './open-disputes-options';

/** What the studio asks about “Open disputes”. */
export const openDisputesSettings = widgetSettings(readOpenDisputesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'howMany', label: 'How many', type: 'number', min: 1, max: 10 },
]);
