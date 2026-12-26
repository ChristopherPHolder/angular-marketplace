import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Pallets and loads that don’t fit a parcel. */
@Service()
export class FreightStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'shipping-desk/freight';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
