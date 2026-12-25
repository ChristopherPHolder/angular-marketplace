import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Requisition,
  RequisitionDraft,
  REQUISITION_KIND,
} from '@marketplace/entities/requisition/model';

/** The requisitions of the current market, from our own backend. */
@Service()
export class RequisitionRepository extends KindRepository<
  Requisition,
  RequisitionDraft
> {
  readonly kind = REQUISITION_KIND;
}
