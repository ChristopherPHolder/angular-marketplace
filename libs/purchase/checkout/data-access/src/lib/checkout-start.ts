import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/**
 * Answers `checkout.start`: opens “checkout”, and passes on what it is about. An
 * order that waits for its money has a page of its own.
 */
export const checkoutStart: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  const { orderId } = params;
  const page = orderId
    ? `purchase/checkout/pay-an-order/${String(orderId)}`
    : 'purchase/checkout';
  await inject(Router).navigate([marketUrl(market, page)], {
    ...(!orderId && { queryParams: params }),
  });
};
