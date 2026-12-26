import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { BidLoader } from '@marketplace/entities/bid/data-access';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Everything somebody bought, at a glance. */
@Service()
export class OverviewStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'orders/overview';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly always = { side: 'buying' } as const;
  readonly claims = moreOf(ClaimLoader, { side: 'buying' });
  readonly claim = oneOf(ClaimLoader);
  readonly bids = moreOf(BidLoader, { side: 'buying' });
  readonly listings = moreOf(ListingLoader);
  readonly shipments = moreOf(ShipmentLoader, { side: 'buying' });
  readonly shipment = oneOf(ShipmentLoader);
}
