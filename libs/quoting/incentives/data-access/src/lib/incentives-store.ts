import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payout, PayoutDraft } from '@marketplace/entities/payout/model';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import { GoalLoader } from '@marketplace/entities/goal/data-access';

/** What sellers earn for results. */
@Service()
export class IncentivesStore extends KindStore<Payout, PayoutDraft> {
  protected readonly domain = 'quoting/incentives';
  protected readonly loader = inject(PayoutLoader);
  protected readonly repository = inject(PayoutRepository);
  protected override readonly moves = ['held', 'cancelled'] as const;
  readonly goals = moreOf(GoalLoader);
  readonly goal = oneOf(GoalLoader);
}
