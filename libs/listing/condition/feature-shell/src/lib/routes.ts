import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What shape it is in. */
export const routes = pagesOf(
  {
    domain: 'listing/condition',
    store: ConditionStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'detail',
      name: 'condition-report',
      title: 'Condition report',
    },
  ],
);
