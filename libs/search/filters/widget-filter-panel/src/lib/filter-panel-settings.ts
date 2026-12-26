import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFilterPanelOptions } from './filter-panel-options';

/** What the studio asks about “Filter panel”. */
export const filterPanelSettings = widgetSettings(readFilterPanelOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'asks',
    label: 'What to ask, in this order',
    help: 'Names from the catalog, “price” and “currency”, one per line. It asks everything without them.',
    type: 'long-text',
  },
  { name: 'counts', label: 'Say how many there are of each', type: 'yes-no' },
]);
