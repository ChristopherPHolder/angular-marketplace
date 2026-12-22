import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLookbookOptions } from './lookbook-options';

/** What the studio asks about “Lookbook”. */
export const lookbookSettings = widgetSettings(readLookbookOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'picture',
    label: 'Address of a picture with several things on it',
    type: 'text',
  },
  { name: 'shows', label: 'What one sees on the picture', type: 'text' },
  {
    name: 'spots',
    label: 'What is on the picture, and where',
    type: 'rows',
    columns: [
      { name: 'listing', label: 'Listing', type: 'text', required: true },
      { name: 'left', label: 'Left', type: 'number', required: true },
      { name: 'top', label: 'Top', type: 'number', required: true },
    ],
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
