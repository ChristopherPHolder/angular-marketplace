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
import { FormLoader } from '@marketplace/entities/form/data-access';

/** The first stop for requests that need a buyer. */
@Service()
export class BuyerIntakeStore extends KindStore<Requisition, RequisitionDraft> {
  protected readonly domain = 'procurement/buyer-intake';
  protected readonly loader = inject(RequisitionLoader);
  protected readonly repository = inject(RequisitionRepository);
  protected override readonly moves = ['approved', 'rejected'] as const;
  readonly forms = moreOf(FormLoader);
  readonly form = oneOf(FormLoader);
}
