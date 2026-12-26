import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { AddressLoader } from '@marketplace/entities/address/data-access';
import { Address } from '@marketplace/entities/address/model';
import { BidLoader } from '@marketplace/entities/bid/data-access';
import { Bid } from '@marketplace/entities/bid/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { OfferLoader } from '@marketplace/entities/offer/data-access';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  CheckoutAnswer,
  CheckoutWish,
  GuestAnswer,
  GuestOrdersAnswer,
  GuestWish,
  OrderPaymentWish,
} from '@marketplace/purchase/checkout/util';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';

/** From a full bag to a paid order. */
@Service()
export class CheckoutStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'purchase/checkout';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly leavesTracesIn = [inject(PaymentsStore)];
  protected override readonly tells = [
    {
      on: 'paid',
      topic: 'order.placed',
      text: 'Thank you. The seller has your money and starts right away.',
      tone: 'success',
    },
  ] as const;
  private readonly addressesLoader = inject(AddressLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly offersLoader = inject(OfferLoader);
  private readonly bidsLoader = inject(BidLoader);

  /** Two people agreed on it, and now somebody pays. */
  offer(id: () => string | undefined): ResourceRef<Offer | undefined> {
    return this.offersLoader.one(id);
  }

  /** They won an auction, and now they pay. */
  bid(id: () => string | undefined): ResourceRef<Bid | undefined> {
    return this.bidsLoader.one(id);
  }

  /** Our server makes the orders, and knows what everything costs. */
  async pay(wish: CheckoutWish): Promise<readonly Order[]> {
    const { orders } = await this.api.post<CheckoutAnswer>(
      `${this.inMarket()}/areas/purchase/checkout`,
      wish,
    );
    this.refresh();
    return orders;
  }

  /** One that waited for its money. */
  async payOrder(wish: OrderPaymentWish): Promise<Order> {
    const paid = await this.api.post<Order>(
      `${this.inMarket()}/areas/purchase/order-payments`,
      wish,
    );
    this.loader.remember([paid]);
    this.tell('paid', paid);
    this.refresh();
    return paid;
  }

  /** Without an account. What comes back with the orders is the way back to them. */
  async payAsGuest(wish: GuestWish): Promise<GuestAnswer> {
    return this.api.post<GuestAnswer>(
      `${this.inMarket()}/areas/purchase/guest-checkout`,
      wish,
    );
  }

  /** What belongs to such a key. */
  guestOrders(
    key: () => string | undefined,
  ): ResourceRef<GuestOrdersAnswer | undefined> {
    return resource({
      id: `${untracked(() => this.inMarket())}:guest-orders:${untracked(key)}`,
      params: key,
      loader: ({ params }) =>
        this.api.get<GuestOrdersAnswer>(this.guestOrdersAt(params)),
    });
  }

  /** From now on they are with everything else this person bought. */
  async claimGuestOrders(key: string): Promise<GuestOrdersAnswer> {
    const answer = await this.api.post<GuestOrdersAnswer>(
      `${this.guestOrdersAt(key)}/owner`,
      {},
    );
    this.loader.remember(answer.orders);
    this.refresh();
    return answer;
  }

  private guestOrdersAt(key: string): string {
    return `${this.inMarket()}/areas/purchase/guest-orders/${encodeURIComponent(key)}`;
  }

  addresses(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Address> | undefined> {
    return this.addressesLoader.list(request);
  }

  address(id: () => string | undefined): ResourceRef<Address | undefined> {
    return this.addressesLoader.one(id);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
