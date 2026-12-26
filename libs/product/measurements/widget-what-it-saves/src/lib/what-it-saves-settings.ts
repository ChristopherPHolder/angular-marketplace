import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhatItSavesOptions } from './what-it-saves-options';

/** What the studio asks about “What it saves”. */
export const whatItSavesSettings = widgetSettings(readWhatItSavesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'saved',
    label: 'Energy saved a year in kWh at first',
    type: 'number',
    min: 0,
    max: 2000,
  },
  {
    name: 'price',
    label: 'Price of one kWh at first',
    type: 'number',
    min: 0.05,
    max: 2,
  },
  {
    name: 'years',
    label: 'Years of use at first',
    type: 'number',
    min: 1,
    max: 25,
  },
]);
