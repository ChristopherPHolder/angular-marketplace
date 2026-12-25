import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierQualityStore } from '@marketplace/purchasing/supplier-quality/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** How good suppliers are. */
export const routes = pagesOf(
  {
    domain: 'purchasing/supplier-quality',
    access: 'permission',
    store: SupplierQualityStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'supplier-quality',
      title: 'Supplier quality',
      intro: 'On time, complete and without faults, over the last months.',
    },
  ],
);
