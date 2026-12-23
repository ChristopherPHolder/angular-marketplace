import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `trade-in.start`: opens “trade in an item”, and passes on what it is about. */
export const tradeInStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate([marketUrl(market, 'repairs/trade-in')], {
    queryParams: params,
  });
};
