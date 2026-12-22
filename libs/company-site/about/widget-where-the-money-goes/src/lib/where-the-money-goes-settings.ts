import { SettingsColumn, widgetSettings } from '@marketplace/core/widgets/util';
import { readWhereTheMoneyGoesOptions } from './where-the-money-goes-options';

const SHARE: readonly SettingsColumn[] = [
  { name: 'label', label: 'Who or what', type: 'text', required: true },
  { name: 'percent', label: 'Percent', type: 'number', required: true },
  { name: 'note', label: 'What for', type: 'text' },
];

/** What the studio asks about “Where the money goes”. */
export const whereTheMoneyGoesSettings = widgetSettings(
  readWhereTheMoneyGoesOptions,
  [
    { name: 'heading', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'long-text' },
    { name: 'amount', label: 'Price to start with', type: 'number', min: 1 },
    { name: 'lowest', label: 'Lowest price', type: 'number', min: 1 },
    { name: 'highest', label: 'Highest price', type: 'number', min: 1 },
    { name: 'sellerLabel', label: 'Who gets most of it', type: 'text' },
    {
      name: 'others',
      label: 'Who else gets a part of the price',
      type: 'rows',
      columns: SHARE,
    },
    {
      name: 'ownPercent',
      label: 'Your part of the price, in percent',
      type: 'number',
      min: 0,
      max: 100,
    },
    { name: 'ownLabel', label: 'What your part is called', type: 'text' },
    {
      name: 'uses',
      label: 'What you do with your part',
      type: 'rows',
      columns: SHARE,
    },
    { name: 'profitLabel', label: 'What is left', type: 'text' },
  ],
);
