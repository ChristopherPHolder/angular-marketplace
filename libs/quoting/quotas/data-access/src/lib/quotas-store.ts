import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Targets for each seller. */
@Service()
export class QuotasStore extends KindStore<Goal, GoalDraft> {
  protected readonly domain = 'quoting/quotas';
  protected readonly loader = inject(GoalLoader);
  protected readonly repository = inject(GoalRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
