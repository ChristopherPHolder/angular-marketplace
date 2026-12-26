import { pagesOf } from '@marketplace/core/kinds/feature';
import { ComparisonStore } from '@marketplace/stores/comparison/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Which stores do well. */
export const routes = pagesOf(
  {
    domain: 'stores/comparison',
    access: 'permission',
    store: ComparisonStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'stores-compared',
      title: 'Stores compared',
      intro: 'Sales, visitors and returns, store by store.',
      notes: [
        {
          heading: 'Compare fairly',
          text: 'A small store in a village is not a flagship. Look at the change, not only the total.',
        },
      ],
    },
  ],
);
