import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGiftCardBalanceOptions } from './gift-card-balance-options';

/** What the studio asks about “Gift card balance”. */
export const giftcardbalanceSettings = widgetSettings(
  readGiftCardBalanceOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'question', label: 'What it asks', type: 'text' },
    {
      name: 'examples',
      label: 'Examples to try',
      type: 'rows',
      columns: [{ name: 'text', label: 'Text', type: 'text', required: true }],
    },
  ],
);
