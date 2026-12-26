import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSellerCardOptions } from './seller-card-options';

/** What the studio asks about “Seller card”. */
export const sellerCardSettings = widgetSettings(readSellerCardOptions, [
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
    name: 'privacyAt',
    label: 'Page with the privacy policy',
    type: 'text',
    help: 'With it, people accept it before they send that form',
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
    name: 'overlap',
    label: 'Let the logo reach into the section above',
    type: 'yes-no',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
