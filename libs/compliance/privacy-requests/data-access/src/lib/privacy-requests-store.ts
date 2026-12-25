import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** People asking about their data. */
@Service()
export class PrivacyRequestsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'compliance/privacy-requests';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['solved', 'open'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
