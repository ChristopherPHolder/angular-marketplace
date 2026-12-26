import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Requisition } from '@marketplace/entities/requisition/model';
import { RequisitionRepository } from './requisition-repository';

/** Loads requisitions for a page, and follows what is asked for. */
@Service()
export class RequisitionLoader extends KindLoader<Requisition> {
  protected readonly repository = inject(RequisitionRepository);
}
