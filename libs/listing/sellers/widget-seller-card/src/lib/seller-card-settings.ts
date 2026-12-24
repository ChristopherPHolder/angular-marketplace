import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSellerCardOptions } from './seller-card-options';

/** What the studio asks about “Seller card”. */
export const sellercardSettings = widgetSettings(readSellerCardOptions, [
  {
    name: 'contact',
    label: 'How to reach the seller',
    type: 'choice',
    options: [
      { value: 'message', label: 'Message' },
      { value: 'phone', label: 'Message and phone' },
      { value: 'phone-and-whatsapp', label: 'Message, phone and WhatsApp' },
    ],
  },
  {
    name: 'letters',
    label: 'A form for people without an account',
    type: 'yes-no',
  },
  {
    name: 'callingCode',
    label: 'Calling code of the country',
    type: 'text',
    help: 'For numbers without one, such as 52',
  },
  {
    name: 'greeting',
    label: 'What a WhatsApp message starts with',
    type: 'text',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
