import { pagesOf } from '@marketplace/core/kinds/feature';
import { PrivacyRequestsStore } from '@marketplace/compliance/privacy-requests/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** People asking about their data. */
export const routes = pagesOf(
  {
    domain: 'compliance/privacy-requests',
    access: 'permission',
    store: PrivacyRequestsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'privacy-requests',
      title: 'Privacy requests',
      intro: 'Who asked for their data, and by when we answer.',
      always: { topic: 'account' },
    },
    {
      page: 'detail',
      name: 'privacy-request',
      title: 'Privacy request',
    },
  ],
);
