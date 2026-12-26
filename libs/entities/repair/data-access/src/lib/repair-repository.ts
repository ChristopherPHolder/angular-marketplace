import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Repair,
  RepairDraft,
  REPAIR_KIND,
} from '@marketplace/entities/repair/model';

/** The repairs of the current market, from our own backend. */
@Service()
export class RepairRepository extends KindRepository<Repair, RepairDraft> {
  readonly kind = REPAIR_KIND;
}
