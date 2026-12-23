import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readInspectorPaceOptions } from './inspector-pace-options';

/** What the studio asks about “Inspector pace”. */
export const inspectorpaceSettings = widgetSettings(readInspectorPaceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
