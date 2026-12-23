import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBenefitUseOptions } from './benefit-use-options';

/** What the studio asks about “Benefit use”. */
export const benefituseSettings = widgetSettings(readBenefitUseOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
