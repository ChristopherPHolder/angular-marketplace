import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readModuleStatusOptions } from './module-status-options';

/** What the studio asks about “Module status”. */
export const moduleStatusSettings = widgetSettings(readModuleStatusOptions, [
  {
    name: 'shows',
    label: 'What it shows',
    type: 'choice',
    options: toOptions(['what changes', 'what is off']),
  },
]);
