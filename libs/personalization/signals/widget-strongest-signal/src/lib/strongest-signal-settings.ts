import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStrongestSignalOptions } from './strongest-signal-options';

/** What the studio asks about “Strongest signal”. */
export const strongestsignalSettings = widgetSettings(
  readStrongestSignalOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Points',
      type: 'rows',
      columns: [
        { name: 'label', label: 'Label', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'number', required: true },
      ],
    },
  ],
);
