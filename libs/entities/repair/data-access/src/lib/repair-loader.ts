import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Repair } from '@marketplace/entities/repair/model';
import { RepairRepository } from './repair-repository';

/** Loads repairs for a page, and follows what is asked for. */
@Service()
export class RepairLoader extends KindLoader<Repair> {
  protected readonly repository = inject(RepairRepository);
}
