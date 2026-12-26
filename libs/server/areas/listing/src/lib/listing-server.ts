import { Layer } from 'effect';
import {
  AreaPlugin,
  beforeChanges,
  onChanges,
} from '@marketplace/server/plugins';
import { checkQuestion } from './check-question';
import { checkReview } from './check-review';
import { followRatings } from './follow-ratings';
import { helpedRoutes } from './helped-routes';
import { questionRoutes } from './question-routes';
import { reviewRoutes } from './review-routes';

/** What people ask and say about a listing: who may, what it adds up to, and what helped others. */
export const listingServer: AreaPlugin = {
  area: 'listing',
  layer: Layer.mergeAll(
    beforeChanges('question', checkQuestion),
    beforeChanges('review', checkReview),
    onChanges(followRatings),
    helpedRoutes,
    questionRoutes,
    reviewRoutes,
  ),
};
