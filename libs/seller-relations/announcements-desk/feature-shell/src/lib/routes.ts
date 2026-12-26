import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import { MESSAGE_TEMPLATE_VIEWS } from '@marketplace/entities/message-template/ui';

/** News we send to sellers. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/announcements-desk',
    access: 'permission',
    store: AnnouncementsDeskStore,
    views: MESSAGE_TEMPLATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-bulletins',
      title: 'Seller bulletins',
      intro: 'Bulletins drafted, sending and sent.',
    },
    {
      page: 'detail',
      name: 'seller-bulletin',
      title: 'Seller bulletin',
    },
    {
      page: 'ask',
      name: 'write-a-seller-bulletin',
      title: 'Write a seller bulletin',
      intro: 'One clear message with one thing to do.',
      submit: 'Save the bulletin',
      done: 'The bulletin is saved. Choose who gets it.',
      steps: [
        {
          name: 'Bulletin',
          schema: {
            fields: [
              {
                name: 'subject',
                label: 'Subject',
                type: 'text',
                required: true,
              },
              {
                name: 'message',
                label: 'Message',
                type: 'long-text',
                required: true,
              },
              {
                name: 'sendAs',
                label: 'Send as',
                type: 'choice',
                options: toOptions(['E-mail', 'In the inbox']),
              },
            ],
          },
        },
        {
          name: 'Action',
          schema: {
            fields: [
              {
                name: 'shouldThey',
                label: 'What should they do?',
                type: 'text',
              },
              { name: 'byWhen', label: 'By when', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'bulletin-reach',
      title: 'Bulletin reach',
      intro: 'Who opened and who acted.',
    },
    {
      page: 'ask',
      name: 'target-sellers',
      title: 'Target sellers',
      intro: 'Send news only to those it concerns.',
      submit: 'Set the audience',
      done: 'The audience is set for this bulletin.',
      steps: [
        {
          name: 'Audience',
          schema: {
            fields: [
              {
                name: 'bulletinName',
                label: 'Bulletin name',
                type: 'text',
                required: true,
              },
              {
                name: 'sellers',
                label: 'Sellers in',
                type: 'choices',
                required: true,
                options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
              },
            ],
          },
        },
        {
          name: 'Narrow down',
          schema: {
            fields: [
              { name: 'categories', label: 'Categories', type: 'long-text' },
              {
                name: 'onlySellersSales',
                label: 'Only sellers with sales this month',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
