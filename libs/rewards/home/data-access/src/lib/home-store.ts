import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { RewardLoader } from '@marketplace/entities/reward/data-access';

/** Members who collect points, and what they hold. */
@Service()
export class HomeStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'rewards/home';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active'] as const;
  readonly rewards = moreOf(RewardLoader);
  readonly reward = oneOf(RewardLoader);
}
