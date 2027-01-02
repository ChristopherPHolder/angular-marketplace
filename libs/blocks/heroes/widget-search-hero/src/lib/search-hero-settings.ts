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
    label: 'Picture behind it, for “with picture” and “on the water”',
    type: 'text',
  },
  {
    name: 'tallPicture',
    label: 'Another picture for phones, for “on the water”',
    type: 'text',
  },
  {
    name: 'horizon',
    label: 'Where the sea begins in it, from 0 at the top to 1',
    type: 'number',
    min: 0.1,
    max: 0.9,
  },
  {
    name: 'boat',
    label: 'A boat in it that rocks',
    help: 'From the left, its waterline and half its width, such as 0.82 0.6 0.14',
    type: 'text',
  },
  {
    name: 'tallBoat',
    label: 'The same boat in the picture for phones',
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
