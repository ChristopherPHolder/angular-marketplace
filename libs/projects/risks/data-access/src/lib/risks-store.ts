import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** What might go wrong, and what we do about it. */
@Service()
export class RisksStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'projects/risks';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['open', 'waiting', 'closed'] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
