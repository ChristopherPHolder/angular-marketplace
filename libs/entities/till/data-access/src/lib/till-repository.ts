import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Till, TillDraft, TILL_KIND } from '@marketplace/entities/till/model';

/** The tills of the current market, from our own backend. */
@Service()
export class TillRepository extends KindRepository<Till, TillDraft> {
  readonly kind = TILL_KIND;
}
