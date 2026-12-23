import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `boost.start`: opens “boost a listing”, and passes on what it is about. */
export const boostStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate([marketUrl(market, 'advertising/boosts')], {
    queryParams: params,
  });
};
