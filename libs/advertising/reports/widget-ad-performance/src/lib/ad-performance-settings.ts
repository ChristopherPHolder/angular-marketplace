import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAdPerformanceOptions } from './ad-performance-options';

/** What the studio asks about “Ad performance”. */
export const adPerformanceSettings = widgetSettings(readAdPerformanceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
