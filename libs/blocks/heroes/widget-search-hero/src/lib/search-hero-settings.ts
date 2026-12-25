import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSearchHeroOptions } from './search-hero-options';

/** What the studio asks about “Search hero”. */
export const searchHeroSettings = widgetSettings(readSearchHeroOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  {
    name: 'placeholder',
    label: 'What the field says while it is empty',
    type: 'text',
  },
]);
