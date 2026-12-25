import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** When buyer and seller can't agree. */
@Service()
export class ClaimsStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'orders/claims';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['withdrawn', 'escalated'] as const;
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly hears = ['claim.resolved'];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'claim.opened',
      text: 'We passed “{what}” on to the seller',
      value: 'subject',
    },
  ] as const;
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
}
