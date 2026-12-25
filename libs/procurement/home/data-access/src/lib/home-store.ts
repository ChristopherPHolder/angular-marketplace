import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Requisition,
  RequisitionDraft,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Buying for a company, from the wish to the order. */
@Service()
export class HomeStore extends KindStore<Requisition, RequisitionDraft> {
  protected readonly domain = 'procurement/home';
  protected readonly loader = inject(RequisitionLoader);
  protected readonly repository = inject(RequisitionRepository);
  protected override readonly moves = [
    'approved',
    'rejected',
    'cancelled',
  ] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
