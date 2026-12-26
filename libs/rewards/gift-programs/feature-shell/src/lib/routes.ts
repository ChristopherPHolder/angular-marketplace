import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Firms that send gifts to their people. */
export const routes = pagesOf(
  {
    domain: 'rewards/gift-programs',
    access: 'permission',
    store: GiftProgramsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'corporate-gift-programs',
      title: 'Corporate gift programs',
      intro: 'Companies with a budget for rewarding others.',
    },
    {
      page: 'detail',
      name: 'gift-program',
      title: 'Gift program',
      views: REWARD_VIEWS,
      one: 'reward',
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'set-up-a-gift-program',
      title: 'Set up a gift program',
      intro: 'Let your company give without choosing for each person.',
      submit: 'Send the request',
      done: 'We call you within a day.',
      steps: [
        {
          name: 'Company',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'contactName',
                label: 'Contact name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Budget',
          schema: {
            fields: [
              {
                name: 'giftsPerYear',
                label: 'Gifts per year',
                type: 'number',
                min: 1,
                max: 100000,
              },
              {
                name: 'amountPerPerson',
                label: 'Amount per person',
                type: 'number',
                required: true,
                min: 5,
                max: 5000,
              },
              {
                name: 'occasion',
                label: 'Occasion',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Holidays',
                  'Anniversaries',
                  'Onboarding',
                  'Thank you',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'gift-spend',
      title: 'Gift spend',
      intro: 'What was spent and what is still open.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'send-gifts-in-bulk',
      title: 'Send gifts in bulk',
      intro: 'One list, many presents.',
      submit: 'Send the gifts',
      done: 'Each recipient gets a link to choose.',
      steps: [
        {
          name: 'Recipients',
          schema: {
            fields: [
              {
                name: 'linkList',
                label: 'Link to the list',
                type: 'link',
                required: true,
              },
              {
                name: 'valuePerGift',
                label: 'Value per gift',
                type: 'number',
                required: true,
                min: 5,
                max: 5000,
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              { name: 'greeting', label: 'Greeting', type: 'long-text' },
              { name: 'send', label: 'Send on', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
