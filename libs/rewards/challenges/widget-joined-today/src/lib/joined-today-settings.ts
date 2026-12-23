import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readJoinedTodayOptions } from './joined-today-options';

/** What the studio asks about “Joined today”. */
export const joinedtodaySettings = widgetSettings(readJoinedTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
