import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDeadlinesAheadOptions } from './deadlines-ahead-options';

/** What the studio asks about “Deadlines ahead”. */
export const deadlinesaheadSettings = widgetSettings(
  readDeadlinesAheadOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
