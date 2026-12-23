import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `requisition.start`: opens “ask to buy something”, and passes on what it is about. */
export const requisitionStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'business/requisitions/ask-to-buy-something')],
    { queryParams: params },
  );
};
