import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Case } from '@marketplace/entities/case/model';
import { CaseRepository } from './case-repository';

/** Loads cases for a page, and follows what is asked for. */
@Service()
export class CaseLoader extends KindLoader<Case> {
  protected readonly repository = inject(CaseRepository);
}
