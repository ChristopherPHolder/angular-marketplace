import { pagesOf } from '@marketplace/core/kinds/feature';
import { AbuseReportsStore } from '@marketplace/communication/abuse-reports/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** Saying that something is wrong. */
export const routes = pagesOf(
  {
    domain: 'communication/abuse-reports',
    store: AbuseReportsStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'create',
      name: 'report-a-listing',
      title: 'Report a listing',
      intro: 'The seller won’t know who told us.',
      submit: 'Send the report',
      done: 'Thank you. We look at it today.',
      about: 'listing',
    },
    {
      page: 'create',
      name: 'report-a-person',
      title: 'Report a person',
      intro: 'They won’t know who told us.',
      submit: 'Send the report',
      done: 'Thank you. We look at it today.',
      about: 'listing',
    },
  ],
);
