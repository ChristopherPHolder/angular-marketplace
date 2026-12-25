import { pagesOf } from '@marketplace/core/kinds/feature';
import { ResultsStore } from '@marketplace/live/results/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** How shows sell. */
export const routes = pagesOf(
  {
    domain: 'live/results',
    access: 'permission',
    store: ResultsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'show-results',
      title: 'Show results',
      intro: 'Viewers, sales and money of every show, set against the last.',
    },
  ],
);
