import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBestScenarioOptions } from './best-scenario-options';

/** What the studio asks about “Best scenario”. */
export const bestscenarioSettings = widgetSettings(readBestScenarioOptions, [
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
]);
