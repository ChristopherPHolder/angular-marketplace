import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Returns brought to the store. */
@Service()
export class CounterReturnsStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'stores/counter-returns';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['decided', 'withdrawn'] as const;
  protected override readonly leavesTracesIn = [inject(TillsStore)];
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
