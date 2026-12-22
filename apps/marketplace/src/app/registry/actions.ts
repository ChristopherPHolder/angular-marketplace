// Written by `npm run libraries` from the plan. Changes are overwritten.
import { ActionDefinition } from '@marketplace/core/actions/util';

export const actions: readonly ActionDefinition[] = [
  {
    name: 'review.write',
    module: 'listing/reviews',
    load: () =>
      import('@marketplace/listing/reviews/data-access').then(
        (m) => m.reviewWrite,
      ),
  },
];
