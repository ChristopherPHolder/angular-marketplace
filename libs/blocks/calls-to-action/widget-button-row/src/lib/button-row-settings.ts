import { widgetSettings } from '@marketplace/core/widgets/util';
import { readButtonRowOptions } from './button-row-options';

/** What the studio asks about “Button row”. */
export const buttonRowSettings = widgetSettings(readButtonRowOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  {
    name: 'buttons',
    label: 'Buttons',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'text', required: true },
      { name: 'icon', label: 'Icon', type: 'text' },
    ],
  },
]);
