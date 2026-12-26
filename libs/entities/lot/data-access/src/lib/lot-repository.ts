import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft, LOT_KIND } from '@marketplace/entities/lot/model';

/** The lots of the current market, from our own backend. */
@Service()
export class LotRepository extends KindRepository<Lot, LotDraft> {
  readonly kind = LOT_KIND;
}
