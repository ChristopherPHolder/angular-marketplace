import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** The countries we sell into, and how each is doing. */
@Service()
export class HomeStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'cross-border/home';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
  protected override readonly moves = [
    'live',
    'maintenance',
    'closed',
  ] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
