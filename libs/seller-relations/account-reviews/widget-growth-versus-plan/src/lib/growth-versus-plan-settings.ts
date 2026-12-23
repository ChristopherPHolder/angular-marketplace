import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGrowthVersusPlanOptions } from './growth-versus-plan-options';

/** What the studio asks about “Growth versus plan”. */
export const growthversusplanSettings = widgetSettings(
  readGrowthVersusPlanOptions,
  [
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
  ],
);
