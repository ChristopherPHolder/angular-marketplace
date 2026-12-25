import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Absence } from '@marketplace/entities/absence/model';
import { AbsenceRepository } from './absence-repository';

/** Loads absences for a page, and follows what is asked for. */
@Service()
export class AbsenceLoader extends KindLoader<Absence> {
  protected readonly repository = inject(AbsenceRepository);
}
