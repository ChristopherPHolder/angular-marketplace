import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFallbackUseOptions } from './fallback-use-options';

/** What the studio asks about “Fallback use”. */
export const fallbackuseSettings = widgetSettings(readFallbackUseOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'facts',
    label: 'Facts',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'text', required: true },
      { name: 'note', label: 'Note', type: 'text', required: true },
    ],
  },
]);
