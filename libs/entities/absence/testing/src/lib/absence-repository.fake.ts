import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { AbsenceRepository } from '@marketplace/entities/absence/data-access';
import {
  Absence,
  AbsenceDraft,
  ABSENCE_KIND,
} from '@marketplace/entities/absence/model';
import { absenceMother } from './absence.mother';

/** Keeps absences in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class AbsenceRepositoryFake extends KindRepositoryFake<
  Absence,
  AbsenceDraft
> {
  readonly kind = ABSENCE_KIND;
  protected readonly mother = absenceMother;
}

export function provideAbsenceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AbsenceRepositoryFake,
    { provide: AbsenceRepository, useExisting: AbsenceRepositoryFake },
  ]);
}
