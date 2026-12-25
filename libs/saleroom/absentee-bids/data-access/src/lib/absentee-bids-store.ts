import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Bid, BidDraft } from '@marketplace/entities/bid/model';
import {
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { LotLoader } from '@marketplace/entities/lot/data-access';

/** Bids left in advance. */
@Service()
export class AbsenteeBidsStore extends KindStore<Bid, BidDraft> {
  protected readonly domain = 'saleroom/absentee-bids';
  protected readonly loader = inject(BidLoader);
  protected readonly repository = inject(BidRepository);
  protected override readonly moves = ['withdrawn'] as const;
  protected override readonly leavesTracesIn = [
    inject(LotsStore),
    inject(BiddersStore),
  ];
  readonly lots = moreOf(LotLoader);
  readonly lot = oneOf(LotLoader);
}
