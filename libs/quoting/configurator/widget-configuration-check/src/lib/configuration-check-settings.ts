import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConfigurationCheckOptions } from './configuration-check-options';

/** What the studio asks about “Configuration check”. */
export const configurationcheckSettings = widgetSettings(
  readConfigurationCheckOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
