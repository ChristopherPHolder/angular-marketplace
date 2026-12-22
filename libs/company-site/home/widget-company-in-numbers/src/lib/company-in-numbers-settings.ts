import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCompanyInNumbersOptions } from './company-in-numbers-options';

/** What the studio asks about “Company in numbers”. */
export const companyInNumbersSettings = widgetSettings(
  readCompanyInNumbersOptions,
  [
    { name: 'heading', label: 'Heading', type: 'text' },
    {
      name: 'numbers',
      label: 'Numbers',
      type: 'rows',
      columns: [
        { name: 'value', label: 'Number', type: 'number', required: true },
        { name: 'unit', label: 'Unit', type: 'text' },
        {
          name: 'label',
          label: 'What is counted',
          type: 'text',
          required: true,
        },
        { name: 'note', label: 'How it was counted', type: 'text' },
      ],
    },
    { name: 'countedOn', label: 'Counted on', type: 'date' },
    {
      name: 'perHour',
      label: 'How often it happens per hour (0 leaves the sentence out)',
      type: 'number',
      min: 0,
    },
    { name: 'paceText', label: 'Sentence with {count}', type: 'text' },
  ],
);
