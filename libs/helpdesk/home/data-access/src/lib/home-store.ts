import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Every question customers ask, until it is answered. */
@Service()
export class HomeStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'helpdesk/home';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = [
    'open',
    'waiting',
    'solved',
    'closed',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
