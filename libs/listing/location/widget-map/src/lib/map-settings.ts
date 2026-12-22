import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMapOptions } from './map-options';

/** What the studio asks about “Map”. */
export const mapSettings = widgetSettings(readMapOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'radius',
    label: 'How exact the map is, in metres',
    type: 'number',
    min: 50,
    max: 5000,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
