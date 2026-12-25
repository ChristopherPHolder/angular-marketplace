import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GiftCardsStore } from '@marketplace/purchase/gift-cards/data-access';

/** Money to give away. */
export const routes = pagesOf(
  { domain: 'purchase/gift-cards', store: GiftCardsStore },
  [
    {
      page: 'ask',
      name: 'buy-a-gift-card',
      title: 'Buy a gift card',
      intro: 'Arrives by e-mail within minutes, or on the day you choose.',
      submit: 'Buy the gift card',
      done: 'It is on its way, wrapped as you like it.',
      steps: [
        {
          name: 'Amount',
          schema: {
            fields: [
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 10,
                max: 500,
              },
              {
                name: 'picture',
                label: 'Picture',
                type: 'choice',
                options: toOptions(['Confetti', 'Flowers', 'Stars', 'Plain']),
              },
            ],
          },
        },
        {
          name: 'For whom',
          schema: {
            fields: [
              {
                name: 'theirName',
                label: 'Their name',
                type: 'text',
                required: true,
              },
              {
                name: 'theirEMail',
                label: 'Their e-mail',
                type: 'email',
                required: true,
              },
              { name: 'message', label: 'Your message', type: 'long-text' },
              { name: 'send', label: 'Send it on', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'redeem-a-gift-card',
      title: 'Redeem a gift card',
      intro: 'The code is on the back of the card, or in the e-mail.',
      submit: 'Add the amount',
      done: 'Added to your balance.',
      signedIn: true,
      steps: [
        {
          name: 'Code',
          schema: {
            fields: [
              { name: 'code', label: 'Code', type: 'text', required: true },
              {
                name: 'remindMeBefore',
                label: 'Remind me before it runs out',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
