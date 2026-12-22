import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTrustStripOptions } from './trust-strip-options';

/** What the studio asks about “Trust strip”. */
export const truststripSettings = widgetSettings(readTrustStripOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'topics',
    label: 'Reasons',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
