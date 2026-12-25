import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { SyncRunLoader } from '@marketplace/entities/sync-run/data-access';

/** Messages that didn't get through. */
@Service()
export class ErrorQueueStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'integrations/error-queue';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['open', 'solved', 'closed'] as const;
  readonly syncRuns = moreOf(SyncRunLoader);
  readonly syncRun = oneOf(SyncRunLoader);
}
