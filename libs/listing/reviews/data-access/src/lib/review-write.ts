import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `review.write`: opens “write a review”, and passes on what it is about. */
export const reviewWrite: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'listing/reviews/write-a-review')],
    { queryParams: params },
  );
};
