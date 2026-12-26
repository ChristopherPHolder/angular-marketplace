import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Shift } from '@marketplace/entities/shift/model';
import { ShiftRepository } from './shift-repository';

/** Loads shifts for a page, and follows what is asked for. */
@Service()
export class ShiftLoader extends KindLoader<Shift> {
  protected readonly repository = inject(ShiftRepository);
}
