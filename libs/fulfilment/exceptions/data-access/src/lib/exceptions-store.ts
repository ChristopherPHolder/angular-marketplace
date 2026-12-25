import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Orders that fell off the normal path. */
@Service()
export class ExceptionsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'fulfilment/exceptions';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['open', 'solved'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
