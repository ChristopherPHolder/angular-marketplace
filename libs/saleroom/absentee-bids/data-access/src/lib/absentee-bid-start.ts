import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `absentee-bid.start`: opens “leave a bid”, and passes on what it is about. */
export const absenteeBidStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'saleroom/absentee-bids/leave-a-bid')],
    { queryParams: params },
  );
};
