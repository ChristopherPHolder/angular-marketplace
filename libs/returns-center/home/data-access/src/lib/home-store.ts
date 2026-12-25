import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Goods coming back, and the decisions they wait for. */
@Service()
export class HomeStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'returns-center/home';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['decided', 'escalated'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
