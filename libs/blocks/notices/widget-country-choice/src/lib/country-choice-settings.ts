import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCountryChoiceOptions } from './country-choice-options';

/** What the studio asks about “Country choice”. */
export const countrychoiceSettings = widgetSettings(readCountryChoiceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  {
    name: 'countries',
    label: 'Countries',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'code', label: 'Code', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'text', required: true },
      { name: 'note', label: 'Note', type: 'text' },
    ],
  },
  {
    name: 'suggests',
    label: 'Suggest the one that fits the browser',
    type: 'yes-no',
  },
]);
