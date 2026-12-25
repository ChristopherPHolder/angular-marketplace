import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';

/** Everyone with an account. */
@Service()
export class PeopleStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'operations/people';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active', 'closed'] as const;
}
