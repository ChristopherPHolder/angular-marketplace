import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Selling face to face. */
@Service()
export class CounterStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'stores/counter';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly leavesTracesIn = [inject(TillsStore)];
  readonly payments = moreOf(PaymentLoader);
  readonly payment = oneOf(PaymentLoader);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
