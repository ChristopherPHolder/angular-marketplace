import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft, CASE_KIND } from '@marketplace/entities/case/model';

/** The cases of the current market, from our own backend. */
@Service()
export class CaseRepository extends KindRepository<Case, CaseDraft> {
  readonly kind = CASE_KIND;
}
