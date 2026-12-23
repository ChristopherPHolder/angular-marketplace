import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExperimentResultOptions } from './experiment-result-options';

/** What the studio asks about “Experiment result”. */
export const experimentresultSettings = widgetSettings(
  readExperimentResultOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'parts',
      label: 'What counts',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'share', label: 'Share', type: 'number', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
