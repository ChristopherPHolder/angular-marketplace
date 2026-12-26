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
  {
    name: 'asks',
    label: 'Questions to pick an answer to instead, by name, one per line',
    type: 'long-text',
  },
  {
    name: 'picture',
    label: 'Picture behind it, for “with picture”',
    type: 'text',
  },
  { name: 'tab', label: 'Words on a tab above the question', type: 'text' },
  { name: 'linksTitle', label: 'In front of the links', type: 'text' },
  {
    name: 'links',
    label: 'Links below the question',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'text', required: true },
    ],
  },
]);
