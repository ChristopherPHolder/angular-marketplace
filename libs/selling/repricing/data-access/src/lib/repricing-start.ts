import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers `repricing.start`: shows what should cost more or less. */
export const repricingStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate(
    [marketUrl(market, 'selling/repricing/price-suggestions')],
    { queryParams: params },
  );
};
