import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import { Case, CaseDraft, CASE_KIND } from '@marketplace/entities/case/model';
import { caseMother } from './case.mother';

/** Keeps cases in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CaseRepositoryFake extends KindRepositoryFake<Case, CaseDraft> {
  readonly kind = CASE_KIND;
  protected readonly mother = caseMother;
}

export function provideCaseRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CaseRepositoryFake,
    { provide: CaseRepository, useExisting: CaseRepositoryFake },
  ]);
}
