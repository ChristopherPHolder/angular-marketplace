import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBackgroundProblemsOptions } from './background-problems-options';

/** What the studio asks about “Background problems”. */
export const backgroundproblemsSettings = widgetSettings(
  readBackgroundProblemsOptions,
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
