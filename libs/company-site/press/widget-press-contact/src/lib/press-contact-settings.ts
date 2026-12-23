import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPressContactOptions } from './press-contact-options';

/** What the studio asks about “Press contact”. */
export const pressContactSettings = widgetSettings(readPressContactOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text', type: 'long-text' },
  {
    name: 'people',
    label: 'Who answers',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'role', label: 'For what', type: 'text' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'languages', label: 'Speaks', type: 'text' },
    ],
  },
]);
