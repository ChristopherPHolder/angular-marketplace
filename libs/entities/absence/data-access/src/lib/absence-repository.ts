import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Absence,
  AbsenceDraft,
  ABSENCE_KIND,
} from '@marketplace/entities/absence/model';

/** The absences of the current market, from our own backend. */
@Service()
export class AbsenceRepository extends KindRepository<Absence, AbsenceDraft> {
  readonly kind = ABSENCE_KIND;
}
