import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** How people must prove who they are. */
@Service()
export class AuthenticationPolicyStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'identity/authentication-policy';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = [
    'review',
    'published',
    'retired',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
