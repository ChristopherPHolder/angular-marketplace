import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListingGridOptions } from './listing-grid-options';

/** What the studio asks about “Listing grid”. */
export const listingGridSettings = widgetSettings(readListingGridOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'show',
    label: 'What to show',
    type: 'choice',
    options: toOptions(['newest', 'most-wanted', 'cheapest']),
  },
  {
    name: 'category',
    label: 'Id of a category, or empty for all of them',
    type: 'text',
  },
  {
    name: 'type',
    label: 'A type from the catalog, or empty for all of them',
    type: 'text',
  },
  { name: 'count', label: 'How many', type: 'number', min: 3, max: 24 },
  { name: 'link', label: 'Where all of them are', type: 'text' },
  {
    name: 'card',
    label: 'What a card says',
    type: 'choice',
    options: toOptions(['small', 'with-facts', 'with-chips', 'photo-first']),
  },
  {
    name: 'columns',
    label:
      'Columns of cards with chips or a large picture, or 0 for as many as fit',
    type: 'number',
    min: 0,
    max: 6,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
