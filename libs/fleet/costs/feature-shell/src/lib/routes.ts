import { pagesOf } from '@marketplace/core/kinds/feature';
import { CostsStore } from '@marketplace/fleet/costs/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What delivering costs. */
export const routes = pagesOf(
  {
    domain: 'fleet/costs',
    access: 'permission',
    store: CostsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'cost-per-delivery',
      title: 'Cost per delivery',
      intro: 'Fuel, wages and vehicles divided by what was delivered.',
      notes: [
        {
          heading: 'What counts',
          text: 'Only your own rounds. Parcel carriers are billed separately.',
        },
      ],
    },
  ],
);
