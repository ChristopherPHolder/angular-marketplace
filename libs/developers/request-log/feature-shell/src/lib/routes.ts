import { pagesOf } from '@marketplace/core/kinds/feature';
import { RequestLogStore } from '@marketplace/developers/request-log/data-access';
import { API_REQUEST_VIEWS } from '@marketplace/entities/api-request/ui';

/** What programs asked for, and what they got. */
export const routes = pagesOf(
  {
    domain: 'developers/request-log',
    access: 'signed-in',
    store: RequestLogStore,
    views: API_REQUEST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'request-log',
      title: 'Request log',
      intro:
        'Every call of the last days, with its answer and how long it took.',
    },
    {
      page: 'detail',
      name: 'request-details',
      title: 'Request details',
    },
  ],
);
