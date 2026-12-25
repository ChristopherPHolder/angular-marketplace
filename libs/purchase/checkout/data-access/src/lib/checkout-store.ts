import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import { Address } from '@marketplace/entities/address/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { OfferLoader } from '@marketplace/entities/offer/data-access';
import { Offer, amountOnTheTable } from '@marketplace/entities/offer/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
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
      on: 'send',
      topic: 'order.placed',
      text: 'Your order is in. Thank you!',
      tone: 'success',
    },
  ] as const;
  private readonly addressesLoader = inject(AddressLoader);
  private readonly addressRepository = inject(AddressRepository);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly offersLoader = inject(OfferLoader);

  /** Two people agreed on it, and now somebody pays. */
  offer(id: () => string | undefined): ResourceRef<Offer | undefined> {
    return this.offersLoader.one(id);
  }

  /** Orders it for what both agreed on. The backend knows then that the offer is paid. */
  async payOffer(offer: Offer): Promise<Order> {
    const { items } = await this.addressRepository.list({ pageSize: 1 });
    return this.add({
      buyerId: offer.buyerId,
      sellerId: offer.sellerId,
      lines: [
        {
          listingId: offer.listingId,
          listingName: offer.listingName,
          quantity: 1,
          price: amountOnTheTable(offer),
        },
      ],
      addressId: items[0]?.id ?? '',
      deliveryMode: 'parcel',
    });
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
