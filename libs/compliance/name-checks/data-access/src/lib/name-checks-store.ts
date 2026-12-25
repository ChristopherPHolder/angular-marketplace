import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Comparing names with lists of people we may not serve. */
@Service()
export class NameChecksStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'compliance/name-checks';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['solved', 'open'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
