import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/quoting/home/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Offers to customers from draft to closed. */
export const routes = pagesOf(
  {
    domain: 'quoting/home',
    access: 'permission',
    store: HomeStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'quote-pipeline',
      title: 'Quote pipeline',
      intro: 'Every open quote, its value and state.',
    },
    {
      page: 'detail',
      name: 'quote-file',
      title: 'Quote file',
    },
    {
      page: 'ask',
      name: 'start-a-quote',
      title: 'Start a quote',
      intro: 'Begin an offer for a customer.',
      submit: 'Start the quote',
      done: 'The quote is drafted. Add lines next.',
      steps: [
        {
          name: 'Customer',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              {
                name: 'contactEMail',
                label: 'Contact e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Offer',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'validUntil',
                label: 'Valid until',
                type: 'date',
                required: true,
              },
              {
                name: 'noteCustomer',
                label: 'Note to the customer',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'quoting-overview',
      title: 'Quoting overview',
      intro: 'Value in the pipeline, win rate and time to close.',
      views: COMPANY_VIEWS,
      all: 'companies',
      notes: [
        {
          heading: 'Follow up',
          text: 'Quotes answered within a day win more often.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'duplicate-a-quote',
      title: 'Duplicate a quote',
      intro: 'Reuse an offer that already worked.',
      submit: 'Duplicate it',
      done: 'A copy is ready to edit.',
      steps: [
        {
          name: 'Copy',
          schema: {
            fields: [
              {
                name: 'quoteCopy',
                label: 'Quote to copy',
                type: 'text',
                required: true,
              },
              {
                name: 'newCustomer',
                label: 'New customer',
                type: 'text',
                required: true,
              },
              {
                name: 'refreshPrices',
                label: 'Refresh prices',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
