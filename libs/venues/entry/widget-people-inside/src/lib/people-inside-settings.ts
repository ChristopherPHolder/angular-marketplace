import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPeopleInsideOptions } from './people-inside-options';

/** What the studio asks about “People inside”. */
export const peopleinsideSettings = widgetSettings(readPeopleInsideOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
