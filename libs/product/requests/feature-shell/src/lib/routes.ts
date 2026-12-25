import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Asking for a price for something made to order. */
export const routes = pagesOf(
  { domain: 'product/requests', store: RequestsStore, views: QUOTE_VIEWS },
  [
    {
      page: 'create',
      name: 'ask-for-a-quote',
      title: 'Ask for a quote',
      intro: 'Say what you need, and sellers tell you what it costs.',
      submit: 'Send the request',
      done: 'Your request is out. Sellers usually answer within three days.',
      about: 'listing',
    },
    {
      page: 'list',
      name: 'compare-quotes',
      title: 'Compare quotes',
      intro: 'The answers to your request, side by side.',
      signedIn: true,
    },
    {
      page: 'list',
      name: 'my-requests',
      title: 'My requests',
      intro: 'What you asked for, and who answered.',
      signedIn: true,
    },
    {
      page: 'detail',
      name: 'request',
      title: 'Request',
      signedIn: true,
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);
