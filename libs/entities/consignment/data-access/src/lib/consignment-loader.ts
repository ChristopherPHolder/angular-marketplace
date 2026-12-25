import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Consignment } from '@marketplace/entities/consignment/model';
import { ConsignmentRepository } from './consignment-repository';

/** Loads consignments for a page, and follows what is asked for. */
@Service()
export class ConsignmentLoader extends KindLoader<Consignment> {
  protected readonly repository = inject(ConsignmentRepository);
}
