import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFilterPanelOptions } from './filter-panel-options';

/** What the studio asks about “Filter panel”. */
export const filterpanelSettings = widgetSettings(readFilterPanelOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
