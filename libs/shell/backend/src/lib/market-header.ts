import { PlatformLocation } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CHOSEN_MARKET } from '@marketplace/core/navigation/data-access';

export const MARKET_HEADER = 'X-Market';

/**
 * Says which market somebody is in, for requests whose address doesn't: who is
 * signed in, what they may do there, or a place on the map. The backend never
 * takes it as proof of anything.
 */
export const sendMarket: HttpInterceptorFn = (request, next) => {
  const market =
    inject(MarketStore).configuration().market ||
    // The session is asked for before the market is loaded.
    inject(CHOSEN_MARKET) ||
    inject(PlatformLocation).pathname.split('/')[1];
  return next(
    market && request.url.startsWith('/api/')
      ? request.clone({ setHeaders: { [MARKET_HEADER]: market } })
      : request,
  );
};
