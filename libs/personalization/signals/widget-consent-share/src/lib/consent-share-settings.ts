import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConsentShareOptions } from './consent-share-options';

/** What the studio asks about “Consent share”. */
export const consentshareSettings = widgetSettings(readConsentShareOptions, [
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
