import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { RewardLoader } from '@marketplace/entities/reward/data-access';

/** The rules of the programme, in words members accept. */
@Service()
export class ProgramTermsStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'rewards/program-terms';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = ['retired'] as const;
  readonly rewards = moreOf(RewardLoader);
  readonly reward = oneOf(RewardLoader);
}
