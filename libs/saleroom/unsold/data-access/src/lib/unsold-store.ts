import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { OfferLoader } from '@marketplace/entities/offer/data-access';

/** What did not sell. */
@Service()
export class UnsoldStore extends KindStore<Lot, LotDraft> {
  protected readonly domain = 'saleroom/unsold';
  protected readonly loader = inject(LotLoader);
  protected readonly repository = inject(LotRepository);
  protected override readonly moves = ['open', 'withdrawn'] as const;
  protected override readonly leavesTracesIn = [inject(LotsStore)];
  readonly offers = moreOf(OfferLoader);
  readonly offer = oneOf(OfferLoader);
}
