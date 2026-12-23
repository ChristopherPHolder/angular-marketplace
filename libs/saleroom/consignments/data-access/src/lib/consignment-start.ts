import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `consignment.start`: opens “take in a consignment”, and passes on what it is about. */
export const consignmentStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'saleroom/consignments/take-in-a-consignment')],
    { queryParams: params },
  );
};
