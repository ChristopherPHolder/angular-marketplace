import { Layer } from 'effect';
import {
  AreaPlugin,
  beforeChanges,
  onChanges,
} from '@marketplace/server/plugins';
import { checkReview } from './check-review';
import { followRatings } from './follow-ratings';
import { reviewRoutes } from './review-routes';

/** What people say about a listing: who may, what it adds up to, and what helped others. */
export const listingServer: AreaPlugin = {
  area: 'listing',
  layer: Layer.mergeAll(
    beforeChanges('review', checkReview),
    onChanges(followRatings),
    reviewRoutes,
  ),
};
