import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Shift,
  ShiftDraft,
  SHIFT_KIND,
} from '@marketplace/entities/shift/model';

/** The shifts of the current market, from our own backend. */
@Service()
export class ShiftRepository extends KindRepository<Shift, ShiftDraft> {
  readonly kind = SHIFT_KIND;
}
