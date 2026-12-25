import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Accounts that behave like trouble. */
@Service()
export class AccountRiskStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'trust-safety/account-risk';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active', 'closed'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
