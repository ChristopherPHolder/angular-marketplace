import { widgetSettings } from '@marketplace/core/widgets/util';
import { readComingSoonOptions } from './coming-soon-options';

/** What the studio asks about “Coming soon”. */
export const comingSoonSettings = widgetSettings(readComingSoonOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'opensAt',
    label: 'When it opens, such as 2027-03-01T09:00:00Z',
    type: 'text',
  },
  {
    name: 'pictures',
    label: 'Picture',
    type: 'rows',
    columns: [
      { name: 'address', label: 'Address', type: 'text', required: true },
      { name: 'shows', label: 'Shows', type: 'text', required: true },
    ],
  },
]);
