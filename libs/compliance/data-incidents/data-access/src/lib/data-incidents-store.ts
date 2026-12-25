import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';

/** When data went somewhere it should not. */
@Service()
export class DataIncidentsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'compliance/data-incidents';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['solved', 'closed'] as const;
}
