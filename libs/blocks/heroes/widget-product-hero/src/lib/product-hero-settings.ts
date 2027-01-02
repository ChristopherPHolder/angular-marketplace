import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readProductHeroOptions } from './product-hero-options';

/** What the studio asks about “Product hero”. */
export const productHeroSettings = widgetSettings(readProductHeroOptions, [
  {
    name: 'show',
    label: 'What to show',
    type: 'choice',
    options: toOptions(['most-wanted', 'newest']),
  },
  { name: 'listing', label: 'Id of a listing to show instead', type: 'text' },
  { name: 'title', label: 'Title', type: 'text' },
  { name: 'text', label: 'Text', type: 'text' },
  {
    name: 'points',
    label: 'What there is to say about it',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
      { name: 'picture', label: 'Number of its picture', type: 'text' },
    ],
  },
  { name: 'label', label: 'Text of the button', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
