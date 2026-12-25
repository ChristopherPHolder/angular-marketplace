import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Who is signed in right now. */
@Service()
export class SessionsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'identity/sessions';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
