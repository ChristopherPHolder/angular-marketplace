import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReorderInOneStepOptions } from './reorder-in-one-step-options';

/** What the studio asks about “Reorder in one step”. */
export const reorderInOneStepSettings = widgetSettings(
  readReorderInOneStepOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
