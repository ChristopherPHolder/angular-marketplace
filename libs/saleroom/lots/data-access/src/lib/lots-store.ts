import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What goes under the hammer. */
@Service()
export class LotsStore extends KindStore<Lot, LotDraft> {
  protected readonly domain = 'saleroom/lots';
  protected readonly loader = inject(LotLoader);
  protected readonly repository = inject(LotRepository);
  protected override readonly moves = ['open', 'withdrawn'] as const;
  protected override readonly leavesTracesIn = [
    inject(SalesStore),
    inject(ConsignmentsStore),
  ];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
