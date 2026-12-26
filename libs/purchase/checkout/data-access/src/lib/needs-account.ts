import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { sellsToGuests } from '@marketplace/purchase/checkout/util';

/** What the checkout can be about, instead of the bag. Each belongs to somebody. */
const SOMEBODYS = ['offerId', 'bidId', 'orderId'];

/** For the page that is being opened: guests pay what is in their bag, where the market lets them. */
export function needsAccount(): boolean {
  const { selling } = inject(MarketStore).configuration();
  const about = inject(Router).currentNavigation()?.extractedUrl.queryParamMap;
  return (
    !sellsToGuests(selling?.checkout) ||
    SOMEBODYS.some((one) => about?.has(one))
  );
}
