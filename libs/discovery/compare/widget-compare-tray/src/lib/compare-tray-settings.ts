import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCompareTrayOptions } from './compare-tray-options';

/** What the studio asks about “Compare tray”. */
export const compareTraySettings = widgetSettings(readCompareTrayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
