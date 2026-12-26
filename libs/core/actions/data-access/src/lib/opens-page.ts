import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/** Answers an action by opening a page, which gets what the action is about: `?listingId=demo:4`. */
export function opensPage(path: string): ActionHandler {
  return async (params) => {
    const { market } = inject(MarketStore).configuration();
    await inject(Router).navigate([marketUrl(market, path)], {
      queryParams: params,
    });
  };
}
