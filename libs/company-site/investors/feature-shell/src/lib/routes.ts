import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { InvestorsStore } from '@marketplace/company-site/investors/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** What owners of the company need to know. */
export const routes = pagesOf(
  {
    domain: 'company-site/investors',
    store: InvestorsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'investors',
      title: 'Investors',
      intro: 'The newest papers and figures.',
      notes: [
        {
          heading: 'Where to ask',
          text: 'Questions from investors go to the finance team, who answer within five working days.',
        },
      ],
    },
    {
      page: 'list',
      name: 'financial-reports',
      title: 'Financial reports',
      intro: 'Yearly and quarterly reports.',
      always: { kind: 'report' },
      asCards: true,
    },
    {
      page: 'overview',
      name: 'share-price',
      title: 'Share price',
      intro: 'The latest figures behind the share price.',
      views: METRIC_VIEWS,
      all: 'metrics',
      notes: [
        {
          heading: 'Not advice',
          text: 'Numbers here are for information. They are no recommendation to buy or sell.',
        },
      ],
    },
  ],
);
