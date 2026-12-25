import { pagesOf } from '@marketplace/core/kinds/feature';
import { QuotesOnSiteStore } from '@marketplace/field-service/quotes-on-site/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Prices given at the customer's door. */
export const routes = pagesOf(
  {
    domain: 'field-service/quotes-on-site',
    access: 'signed-in',
    store: QuotesOnSiteStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'on-site-quotes',
      title: 'On-site quotes',
      intro: 'Quotes made during visits.',
    },
    {
      page: 'detail',
      name: 'on-site-quote',
      title: 'On-site quote',
    },
    {
      page: 'create',
      name: 'quote-on-site',
      title: 'Quote on site',
      intro: 'Price extra work while you stand in front of it.',
      submit: 'Make the quote',
      done: 'The quote is ready to show.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'upsell-value',
      title: 'Upsell value',
      intro: 'What extra work adds.',
      notes: [
        {
          heading: 'No pressure',
          text: 'Explain what can wait. Customers come back to those who do.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'collect-a-signature',
      title: 'Collect a signature',
      intro: 'The customer agrees to the price on the spot.',
      submit: 'Confirm',
      done: 'The acceptance is recorded.',
      steps: [
        {
          name: 'Signature',
          schema: {
            fields: [
              {
                name: 'quoteTitle',
                label: 'Quote title',
                type: 'text',
                required: true,
              },
              {
                name: 'signedBy',
                label: 'Signed by',
                type: 'text',
                required: true,
              },
              {
                name: 'agreesPrice',
                label: 'Agrees to the price',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
