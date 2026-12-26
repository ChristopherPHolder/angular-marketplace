import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Consignment,
  ConsignmentDraft,
  CONSIGNMENT_KIND,
} from '@marketplace/entities/consignment/model';

/** The consignments of the current market, from our own backend. */
@Service()
export class ConsignmentRepository extends KindRepository<
  Consignment,
  ConsignmentDraft
> {
  readonly kind = CONSIGNMENT_KIND;
}
