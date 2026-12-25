import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';

/** Bringing friends. */
@Service()
export class ReferralsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'account/referrals';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
}
