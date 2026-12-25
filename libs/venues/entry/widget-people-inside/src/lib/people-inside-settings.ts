import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPeopleInsideOptions } from './people-inside-options';

/** What the studio asks about “People inside”. */
export const peopleInsideSettings = widgetSettings(readPeopleInsideOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
