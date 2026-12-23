import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPlansOptions } from './plans-options';

/** What the studio asks about “Plans”. */
export const plansSettings = widgetSettings(readPlansOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'plans',
    label: 'Plans',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'For whom', type: 'text' },
      {
        name: 'monthly',
        label: 'Price a month',
        type: 'number',
        required: true,
      },
      {
        name: 'yearly',
        label: 'A month, when paid for a year',
        type: 'number',
      },
      {
        name: 'percent',
        label: 'Percent of a sale',
        type: 'number',
        required: true,
      },
      { name: 'perSale', label: 'And for every sale', type: 'number' },
    ],
  },
  {
    name: 'features',
    label: 'What is in them',
    type: 'rows',
    columns: [
      { name: 'name', label: 'What', type: 'text', required: true },
      {
        name: 'values',
        label: 'For each plan: yes, no or a word',
        type: 'text',
        isList: true,
      },
    ],
  },
  { name: 'givesAdvice', label: 'Help people choose', type: 'yes-no' },
  { name: 'startPath', label: 'Where the buttons lead', type: 'text' },
  { name: 'startLabel', label: 'What the buttons say', type: 'text' },
]);
